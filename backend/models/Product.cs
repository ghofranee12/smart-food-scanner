public class Product
{
    public int Id { get; set; }
    public string Barcode { get; set; }
    public string Name { get; set; }
    public string Brand { get; set; }
    public string Category { get; set; }
    public List<Ingredient> Ingredients { get; set; }
    public double? EnergyKcal { get; set; }
    public double? Proteins { get; set; }
    public double? Carbs { get; set; }
    public double? Sugars { get; set; }
    public double? Fats { get; set; }
    public double? Salt { get; set; }

    public bool IsDataComplete =>
        EnergyKcal.HasValue && Proteins.HasValue && Carbs.HasValue &&
        Sugars.HasValue && Fats.HasValue && Salt.HasValue &&
        Ingredients != null && Ingredients.Count > 0;

    public Product(int id, string barcode, string name, string brand, string category,
                   List<Ingredient> ingredients,
                   double? energy, double? proteins, double? carbs,
                   double? sugars, double? fats, double? salt)
    {
        if (string.IsNullOrWhiteSpace(barcode))
            throw new ArgumentException("Le code-barres est obligatoire.");
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Le nom du produit est obligatoire.");
        if (ingredients == null || ingredients.Count == 0)
            throw new ArgumentException("La liste d'ingrédients ne peut pas être vide.");
        if (energy < 0 || proteins < 0 || carbs < 0 || sugars < 0 || fats < 0 || salt < 0)
            throw new ArgumentException("Une valeur nutritionnelle ne peut pas être négative.");

        Id = id; Barcode = barcode; Name = name;
        Brand = brand; Category = category;
        Ingredients = ingredients;
        EnergyKcal = energy; Proteins = proteins; Carbs = carbs;
        Sugars = sugars; Fats = fats; Salt = salt;
    }

    public override string ToString()
        => $"[{Barcode}] {Name} - {Brand} ({Category})";
}