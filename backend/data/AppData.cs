using SmartFoodScanner.Models;
using SmartFoodScanner.Services;

namespace SmartFoodApi.Data
{
    public class AppData
    {
        public ProductManager Manager { get; } = new();
        public CompatibilityService Service { get; } = new();
        public List<UserProfile> Profiles { get; } = new();

        public AppData()
        {
            Profiles.Add(new UserProfile(1, "Alice", "Vegan",
                new List<string> { "lait", "œuf" }, 20, 1.0));
            Profiles.Add(new UserProfile(2, "Bob", "LowSugar",
                new List<string> { "arachides" }, 10, 0.5));
            Profiles.Add(new UserProfile(3, "Chloé", "GlutenFree",
                new List<string> { "céleri" }, 30, 2.0));

            Manager.AddProduct(new Product(1, "100001", "Chocolate Dark", "Lindt", "Chocolat",
                new List<Ingredient> {
                    new Ingredient(1, "Cacao", false, false, null),
                    new Ingredient(2, "sucre", false, false, null),
                    new Ingredient(3, "lait", true, true, "Contient")
                }, 550, 7, 60, 45, 30, 0.2));

            Manager.AddProduct(new Product(2, "100002", "Vegetable Soup", "Knorr", "Soupe",
                new List<Ingredient> {
                    new Ingredient(1, "Eau", false, false, null),
                    new Ingredient(2, "carotte", false, false, null),
                    new Ingredient(3, "sel", false, false, null),
                    new Ingredient(4, "céleri", true, false, null)
                }, 80, 3, 10, 5, 2, 1.8));

            Manager.AddProduct(new Product(3, "100003", "Protein Bar", "PowerBar", "Barre",
                new List<Ingredient> {
                    new Ingredient(1, "Arachides", true, false, "Traces"),
                    new Ingredient(2, "protéines de lait", true, true, "Contient"),
                    new Ingredient(3, "sucre", false, false, null)
                }, 420, 20, 40, 30, 15, 0.4));

            Manager.AddProduct(new Product(4, "100004", "Vegan Biscuit", "BioVegan", "Biscuit",
                new List<Ingredient> {
                    new Ingredient(1, "Farine de blé", false, false, null),
                    new Ingredient(2, "huile végétale", false, false, null),
                    new Ingredient(3, "sucre", false, false, null)
                }, 390, 6, 55, 18, 12, 0.6));

            Manager.AddProduct(new Product(5, "100005", "Fruit Juice", "Tropicana", "Boisson",
                new List<Ingredient> {
                    new Ingredient(1, "Eau", false, false, null),
                    new Ingredient(2, "jus de fruits", false, false, null),
                    new Ingredient(3, "sucre", false, false, null)
                }, 110, 1, 25, 25, 0, 0.1));
        }
    }
}