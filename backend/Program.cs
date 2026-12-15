using SmartFoodApi.Data;
using SmartFoodApi.Endpoints;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<AppData>();
builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
    p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();
app.UseCors();

app.MapProductEndpoints();
app.MapAnalysisEndpoints();

app.Run();