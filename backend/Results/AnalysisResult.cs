using System.Collections.Generic;
using SmartFoodScanner.Models;

namespace SmartFoodScanner.Results
{
    public class AnalysisResult
    {
        public CompatibilityStatus Status { get; set; }
        public List<string> Reasons { get; set; } = new();
        public List<string> DetectedAllergens { get; set; } = new();
        public List<string> UnmetCriteria { get; set; } = new();
        public List<string> MissingInformation { get; set; } = new();

        public override string ToString() =>
            $"Statut: {Status}\n" +
            $"Raisons: {string.Join(" | ", Reasons)}\n" +
            $"Allergènes: {string.Join(", ", DetectedAllergens)}\n" +
            $"Critères non satisfaits: {string.Join(", ", UnmetCriteria)}\n" +
            $"Info manquantes: {string.Join(", ", MissingInformation)}";
    }
}