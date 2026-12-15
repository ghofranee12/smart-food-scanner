

using System;
using System.Collections.Generic;
using System.Linq;
using SmartFoodScanner.Models;
using SmartFoodScanner.Results;

namespace SmartFoodScanner.Services
{
    public class CompatibilityService
    {
        // ===== 5.2 Analyse allergies =====
        private void AnalyzeAllergies(Product p, UserProfile u, AnalysisResult r)
        {
            foreach (var allergy in u.Allergies)
            {
                var matches = p.Ingredients
                    .Where(i => i.Name.ToLower().Contains(allergy.ToLower()))
                    .ToList();

                foreach (var ing in matches)
                {
                    r.DetectedAllergens.Add($"{ing.Name} (allergie déclarée: {allergy})");
                    r.Reasons.Add($"Allergène détecté : {ing.Name}");

                    if (!string.IsNullOrEmpty(ing.OriginStatus) &&
                        ing.OriginStatus.ToLower().Contains("trace"))
                    {
                        r.Reasons.Add($"⚠️ Traces potentielles de {ing.Name}");
                    }
                }
            }
        }
        // ===== 5.3 Analyse régime =====
        private void AnalyzeDiet(Product p, UserProfile u, AnalysisResult r)
        {
            switch (u.DietType)
            {
                case "Vegetarian":
                    var meat = p.Ingredients
                        .Where(i => i.IsAnimalOrigin && !IsMilkOrEgg(i.Name))
                        .ToList();
                    if (meat.Any())
                        r.UnmetCriteria.Add(
                            $"Contient de la viande (non végétarien) : {string.Join(", ", meat.Select(i => i.Name))}");
                    break;

                case "Vegan":
                    var animal = p.Ingredients.Where(i => i.IsAnimalOrigin).ToList();
                    if (animal.Any())
                        r.UnmetCriteria.Add(
                            $"Contient des ingrédients d'origine animale : {string.Join(", ", animal.Select(i => i.Name))}");
                    break;

                case "GlutenFree":
                    var gluten = p.Ingredients
                        .Where(i => i.Name.ToLower().Contains("blé")
                                 || i.Name.ToLower().Contains("farine")
                                 || i.Name.ToLower().Contains("gluten"))
                        .ToList();
                    if (gluten.Any())
                        r.UnmetCriteria.Add(
                            $"Contient du gluten : {string.Join(", ", gluten.Select(i => i.Name))}");
                    break;

                case "LowSugar":
                    if (!p.Sugars.HasValue)
                        r.MissingInformation.Add("Taux de sucre inconnu (impossible de conclure LowSugar)");
                    else if (u.MaxSugar.HasValue && p.Sugars.Value > u.MaxSugar.Value)
                        r.UnmetCriteria.Add($"Sucre {p.Sugars} g > limite {u.MaxSugar} g");
                    break;

                case "Balanced":
                    if (!p.IsDataComplete)
                        r.MissingInformation.Add("Données nutritionnelles incomplètes (régime Balanced)");
                    break;
            }
        }

        // Helper utilisé par Vegetarian
        private bool IsMilkOrEgg(string name)
        {
            var n = name.ToLower();
            return n.Contains("lait") || n.Contains("œuf") || n.Contains("oeuf");
        }
        // ===== 5.4 Méthode principale =====
        public AnalysisResult AnalyzeProduct(Product product, UserProfile user)
        {
            if (product == null) throw new ArgumentNullException(nameof(product));
            if (user == null) throw new ArgumentNullException(nameof(user));

            var result = new AnalysisResult();

            // 1) Données manquantes
            if (product.Ingredients == null || product.Ingredients.Count == 0)
                result.MissingInformation.Add("Liste d'ingrédients vide");
            if (!product.EnergyKcal.HasValue) result.MissingInformation.Add("Calories manquantes");
            if (!product.Proteins.HasValue) result.MissingInformation.Add("Protéines manquantes");
            if (!product.Sugars.HasValue) result.MissingInformation.Add("Sucre manquant");
            if (!product.Salt.HasValue) result.MissingInformation.Add("Sel manquant");

            // 2) Allergies — priorité absolue
            AnalyzeAllergies(product, user, result);

            // 3) Régime
            AnalyzeDiet(product, user, result);

            // 4) Décision (ordre de priorité strict)
            if (result.DetectedAllergens.Count > 0)
                result.Status = CompatibilityStatus.Incompatible;
            else if (result.UnmetCriteria.Count > 0)
                result.Status = CompatibilityStatus.Incompatible;
            else if (result.MissingInformation.Count > 0)
                result.Status = CompatibilityStatus.NeedsVerification;
            else
                result.Status = CompatibilityStatus.Compatible;

            return result;
        }
        // ===== 6.2 Distinguer les cas de certification =====
        public static string ClassifyCertification(Product p, Certification c)
        {
            if (c != null && c.Status == "Verified" && !string.IsNullOrEmpty(c.EvidenceUrl))
                return "Certification vérifiée";

            var suspect = p.Ingredients.FirstOrDefault(i =>
                i.OriginStatus != null &&
                i.OriginStatus.ToLower().Contains("signal"));

            if (suspect != null)
                return $"Ingrédient signalé : {suspect.Name}";

            return "Informations à vérifier — l'analyse des ingrédients " +
                   "ne constitue PAS une preuve officielle de certification.";
        }
    } // ← accolade fermante de la classe CompatibilityService
}     // ← accolade fermante du namespace
      // (les autres méthodes 5.3, 5.4 et le helper IsMilkOrEgg viennent plus bas
      //  DANS LA MÊME CLASSE, avant l'accolade fermante)