using System;

namespace SmartFoodScanner.Models
{
    public class Certification
    {
        public int CertificationId { get; set; }
        public int ProductId { get; set; }
        public string Type { get; set; }       // "Halal", "Bio", "Vegan"
        public string Issuer { get; set; }
        public string Status { get; set; }     // "Verified", "Pending", "Rejected"
        public string EvidenceUrl { get; set; }
        public DateTime CheckedAt { get; set; }
    }
}