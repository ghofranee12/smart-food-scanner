using SmartFoodApi.Data;
using SmartFoodScanner.Exceptions;

namespace SmartFoodApi.Endpoints
{
    public static class AnalysisEndpoints
    {
        public static void MapAnalysisEndpoints(this WebApplication app)
        {
            app.MapPost("/api/analyze", (AnalyzeRequest req, AppData data) =>
            {
                try
                {
                    var product = data.Manager.FindByBarcode(req.Barcode);
                    var user = data.Profiles.First(u => u.UserId == req.UserId);
                    var r = data.Service.AnalyzeProduct(product, user);

                    return Results.Ok(new
                    {
                        status = r.Status.ToString(),
                        reasons = r.Reasons,
                        detectedAllergens = r.DetectedAllergens,
                        unmetCriteria = r.UnmetCriteria,
                        missingInformation = r.MissingInformation,
                        productName = product.Name,
                        profileName = user.FullName
                    });
                }
                catch (ProductNotFoundException ex)
                {
                    return Results.NotFound(new { error = ex.Message });
                }
            });
        }

        public record AnalyzeRequest(string Barcode, int UserId);
    }
}