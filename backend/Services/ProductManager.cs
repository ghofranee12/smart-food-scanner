using System;
using System.Collections.Generic;
using System.Linq;
using SmartFoodScanner.Models;
using SmartFoodScanner.Exceptions;
public class ProductManager
{
    private readonly List<Product> _products = new();

    public void AddProduct(Product p)
    {
        if (p == null) throw new ArgumentNullException(nameof(p));
        if (_products.Any(x => x.Barcode == p.Barcode))
            throw new InvalidOperationException($"Le code-barres {p.Barcode} existe déjà.");
        _products.Add(p);
    }

    public Product FindByBarcode(string barcode)
    {
        var p = _products.FirstOrDefault(x => x.Barcode == barcode);
        if (p == null)
            throw new ProductNotFoundException($"Aucun produit avec le code-barres {barcode}.");
        return p;
    }

    public List<Product> SearchByNameOrBrand(string term)
    {
        if (string.IsNullOrWhiteSpace(term)) return new List<Product>();
        term = term.ToLower();
        return _products
            .Where(p => p.Name.ToLower().Contains(term) || p.Brand.ToLower().Contains(term))
            .ToList();
    }

    public List<Product> GetProductsWithSugarAbove(double threshold)
        => _products.Where(p => p.Sugars.HasValue && p.Sugars.Value > threshold).ToList();

    // LINQ demandé
    public List<Product> Top3BySugar() =>
        _products.Where(p => p.Sugars.HasValue)
                 .OrderByDescending(p => p.Sugars.Value)
                 .Take(3).ToList();

    public Product LowestSalt() =>
        _products.Where(p => p.Salt.HasValue)
                 .OrderBy(p => p.Salt.Value)
                 .FirstOrDefault();

    public double AverageCalories() =>
        _products.Where(p => p.EnergyKcal.HasValue)
                 .Select(p => p.EnergyKcal.Value)
                 .DefaultIfEmpty(0)
                 .Average();

    public int TotalCount => _products.Count;

    public List<Product> GetAll() => _products;
}