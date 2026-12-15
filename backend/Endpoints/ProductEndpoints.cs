using SmartFoodApi.Data;
using SmartFoodScanner.Exceptions;
using SmartFoodScanner.Models;

namespace SmartFoodApi.Endpoints
{
    public static class ProductEndpoints
    {
        public static void MapProductEndpoints(this WebApplication app)
        {
            app.MapGet("/api/products", (AppData data) =>
                data.Manager.GetAll().Select(p => new
                {
                    p.Id,
                    p.Barcode,
                    p.Name,
                    p.Brand,
                    p.Category,
                    energyKcal = p.EnergyKcal,
                    proteins = p.Proteins,
                    carbs = p.Carbs,
                    sugars = p.Sugars,
                    fats = p.Fats,
                    salt = p.Salt,
                    isDataComplete = p.IsDataComplete,
                    ingredients = p.Ingredients.Select(i => new
                    {
                        i.Name,
                        i.IsAllergen,
                        i.IsAnimalOrigin,
                        i.OriginStatus
                    })
                }));

            app.MapGet("/api/products/{barcode}", (string barcode, AppData data) =>
            {
                try { return Results.Ok(data.Manager.FindByBarcode(barcode)); }
                catch (ProductNotFoundException ex) { return Results.NotFound(new { error = ex.Message }); }
            });

            // NOUVEAU : recherche par nom ou marque
            app.MapGet("/api/products/search/{term}", (string term, AppData data) =>
                data.Manager.SearchByNameOrBrand(term).Select(p => new
                {
                    p.Barcode,
                    p.Name,
                    p.Brand,
                    p.Category,
                    energyKcal = p.EnergyKcal,
                    sugars = p.Sugars,
                    salt = p.Salt
                }));

            // NOUVEAU : ajouter un produit
            app.MapPost("/api/products", (CreateProductDto dto, AppData data) =>
            {
                try
                {
                    var product = new Product(
                        0, dto.Barcode, dto.Name, dto.Brand, dto.Category,
                        dto.Ingredients.Select((ing, idx) => new Ingredient(
                            idx + 1, ing.Name, ing.IsAllergen, ing.IsAnimalOrigin, ing.OriginStatus
                        )).ToList(),
                        dto.EnergyKcal, dto.Proteins, dto.Carbs, dto.Sugars, dto.Fats, dto.Salt
                    );
                    data.Manager.AddProduct(product);
                    return Results.Ok(new { message = "Produit ajouté avec succès" });
                }
                catch (InvalidOperationException ex) { return Results.BadRequest(new { error = ex.Message }); }
                catch (ArgumentException ex) { return Results.BadRequest(new { error = ex.Message }); }
            });

            app.MapGet("/api/stats", (AppData data) => new
            {
                total = data.Manager.TotalCount,
                avgCalories = data.Manager.AverageCalories(),
                top3Sugar = data.Manager.Top3BySugar().Select(p => new { p.Name, p.Sugars }),
                lowestSalt = data.Manager.LowestSalt() is var ls && ls != null
                    ? new { ls.Name, ls.Salt } : null
            });

            app.MapGet("/api/profiles", (AppData data) =>
                data.Profiles.Select(u => new
                {
                    u.UserId,
                    u.FullName,
                    u.DietType,
                    u.Allergies,
                    u.MaxSugar,
                    u.MaxSalt
                }));

            // NOUVEAU : produits incompatibles pour un profil
            app.MapGet("/api/incompatible/{userId}", (int userId, AppData data) =>
            {
                var user = data.Profiles.FirstOrDefault(u => u.UserId == userId);
                if (user == null) return Results.NotFound(new { error = "Profil introuvable" });

                var list = data.Manager.GetAll()
                    .Select(p => new { Product = p, Result = data.Service.AnalyzeProduct(p, user) })
                    .Where(x => x.Result.Status == CompatibilityStatus.Incompatible)
                    .Select(x => new
                    {
                        x.Product.Barcode,
                        x.Product.Name,
                        x.Product.Brand,
                        reasons = x.Result.Reasons,
                        allergens = x.Result.DetectedAllergens,
                        unmet = x.Result.UnmetCriteria
                    });
                return Results.Ok(list);
            });

            // NOUVEAU : comparaison de deux produits
            app.MapGet("/api/compare/{barcode1}/{barcode2}", (string barcode1, string barcode2, AppData data) =>
            {
                try
                {
                    var p1 = data.Manager.FindByBarcode(barcode1);
                    var p2 = data.Manager.FindByBarcode(barcode2);

                    var onlyInP1 = p1.Ingredients.Select(i => i.Name.ToLower())
                        .Except(p2.Ingredients.Select(i => i.Name.ToLower())).ToList();
                    var onlyInP2 = p2.Ingredients.Select(i => i.Name.ToLower())
                        .Except(p1.Ingredients.Select(i => i.Name.ToLower())).ToList();

                    return Results.Ok(new
                    {
                        product1 = new { p1.Name, p1.EnergyKcal, p1.Proteins, p1.Sugars, p1.Salt },
                        product2 = new { p2.Name, p2.EnergyKcal, p2.Proteins, p2.Sugars, p2.Salt },
                        diffCalories = (p1.EnergyKcal.HasValue && p2.EnergyKcal.HasValue)
                            ? Math.Abs(p1.EnergyKcal.Value - p2.EnergyKcal.Value) : (double?)null,
                        diffProteins = (p1.Proteins.HasValue && p2.Proteins.HasValue)
                            ? Math.Abs(p1.Proteins.Value - p2.Proteins.Value) : (double?)null,
                        diffSugars = (p1.Sugars.HasValue && p2.Sugars.HasValue)
                            ? Math.Abs(p1.Sugars.Value - p2.Sugars.Value) : (double?)null,
                        diffSalt = (p1.Salt.HasValue && p2.Salt.HasValue)
                            ? Math.Abs(p1.Salt.Value - p2.Salt.Value) : (double?)null,
                        onlyInProduct1 = onlyInP1,
                        onlyInProduct2 = onlyInP2
                    });
                }
                catch (ProductNotFoundException ex) { return Results.NotFound(new { error = ex.Message }); }
            });

            // NOUVEAU : campagne de tests
            app.MapGet("/api/tests", (AppData data) =>
            {
                var results = new List<object>();

                // Test 1 : produit sans allergène
                var p1 = new Product(99, "999001", "Riz Nature", "Test", "Céréale",
                    new List<Ingredient> {
                        new(1, "riz", false, false, null),
                        new(2, "eau", false, false, null)
                    }, 130, 2.7, 28, 0.1, 0.3, 0.01);
                var u1 = new UserProfile(99, "Test", "Balanced", new List<string> { "lait" }, 50, 2);
                var r1 = data.Service.AnalyzeProduct(p1, u1);
                results.Add(new
                {
                    test = "1. Produit sans allergène",
                    expected = "Compatible",
                    obtained = r1.Status.ToString(),
                    passed = r1.Status == CompatibilityStatus.Compatible
                });

                // Test 2 : allergène déclaré
                var p2 = data.Manager.FindByBarcode("100001");
                var u2 = new UserProfile(98, "Bob", "Balanced", new List<string> { "lait" }, 100, 5);
                var r2 = data.Service.AnalyzeProduct(p2, u2);
                results.Add(new
                {
                    test = "2. Allergène déclaré (lait)",
                    expected = "Incompatible",
                    obtained = r2.Status.ToString(),
                    passed = r2.Status == CompatibilityStatus.Incompatible && r2.DetectedAllergens.Count > 0
                });

                // Test 3 : Vegan
                var p3 = data.Manager.FindByBarcode("100003");
                var u3 = new UserProfile(97, "Chloé", "Vegan", new List<string>(), 100, 5);
                var r3 = data.Service.AnalyzeProduct(p3, u3);
                results.Add(new
                {
                    test = "3. Incompatible Vegan",
                    expected = "Incompatible",
                    obtained = r3.Status.ToString(),
                    passed = r3.Status == CompatibilityStatus.Incompatible
                });

                // Test 4 : données incomplètes
                var p4 = new Product(96, "999004", "Mystery Snack", "Test", "Snack",
                    new List<Ingredient> { new(1, "céréales", false, false, null) },
                    300, 5, 40, null, 10, null);
                var u4 = new UserProfile(96, "David", "LowSugar", new List<string>(), 20, 1);
                var r4 = data.Service.AnalyzeProduct(p4, u4);
                results.Add(new
                {
                    test = "4. Infos incomplètes",
                    expected = "NeedsVerification",
                    obtained = r4.Status.ToString(),
                    passed = r4.Status == CompatibilityStatus.NeedsVerification
                });

                // Test 5 : code-barres dupliqué
                bool passed5 = false;
                try
                {
                    var pm = new ProductManager();
                    pm.AddProduct(p1);
                    pm.AddProduct(p1);
                }
                catch (InvalidOperationException) { passed5 = true; }
                results.Add(new
                {
                    test = "5. Code-barres dupliqué",
                    expected = "Exception InvalidOperationException",
                    obtained = passed5 ? "Exception levée" : "Aucune exception",
                    passed = passed5
                });

                // Test 6 : produit inexistant
                bool passed6 = false;
                try
                {
                    data.Manager.FindByBarcode("000000");
                }
                catch (ProductNotFoundException) { passed6 = true; }
                results.Add(new
                {
                    test = "6. Recherche produit inexistant",
                    expected = "Exception ProductNotFoundException",
                    obtained = passed6 ? "Exception levée" : "Aucune exception",
                    passed = passed6
                });

                return Results.Ok(new
                {
                    total = results.Count,
                    passed = results.Count(r => (bool)r.GetType().GetProperty("passed")!.GetValue(r)!),
                    tests = results
                });
            });
        }

        public record CreateProductDto(
            string Barcode, string Name, string Brand, string Category,
            List<IngredientDto> Ingredients,
            double? EnergyKcal, double? Proteins, double? Carbs,
            double? Sugars, double? Fats, double? Salt);

        public record IngredientDto(string Name, bool IsAllergen, bool IsAnimalOrigin, string OriginStatus);
    }
}