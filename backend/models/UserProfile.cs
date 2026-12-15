public class UserProfile
{
    public int UserId { get; set; }
    public string FullName { get; set; }
    public string DietType { get; set; } // "Vegetarian", "Vegan", "GlutenFree", "LowSugar", "Balanced"
    public List<string> Allergies { get; set; }
    public double? MaxSugar { get; set; }
    public double? MaxSalt { get; set; }

    public UserProfile(int id, string fullName, string dietType,
                       List<string> allergies, double? maxSugar, double? maxSalt)
    {
        if (string.IsNullOrWhiteSpace(fullName))
            throw new ArgumentException("Le nom complet est obligatoire.");
        UserId = id; FullName = fullName; DietType = dietType;
        Allergies = allergies ?? new List<string>();
        MaxSugar = maxSugar; MaxSalt = maxSalt;
    }
}