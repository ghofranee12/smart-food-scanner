public class Ingredient
{
    public int Id { get; set; }
    public string Name { get; set; }
    public bool IsAllergen { get; set; }
    public bool IsAnimalOrigin { get; set; }
    public string OriginStatus { get; set; } // ex: "Traces", "Contient", null

    public Ingredient(int id, string name, bool isAllergen, bool isAnimalOrigin, string originStatus)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Le nom de l'ingrédient est obligatoire.");
        Id = id;
        Name = name;
        IsAllergen = isAllergen;
        IsAnimalOrigin = isAnimalOrigin;
        OriginStatus = originStatus;
    }

    public override string ToString()
        => $"{Name} (Allergène: {IsAllergen}, Animal: {IsAnimalOrigin}, Statut: {OriginStatus ?? "N/A"})";
}