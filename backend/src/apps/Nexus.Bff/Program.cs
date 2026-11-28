using System.Reflection;
using Nexus.Bff.Extensions;
using Serilog;
using Shared.Logging;

var builder = WebApplication.CreateBuilder(args);

var executingAssembly = Assembly.GetExecutingAssembly(); 
var configuration = builder.Configuration;
var environment = builder.Environment; 
var host = builder.Host;

builder.Logging.ClearProviders();
builder.Host.AddSerilogLogger(); 

builder.Services
    //Default
    .AddOpenApi()
    .AddAuthorization()
    // Custom
    .ConfigureOptions()
    .AddServices(configuration)
    .AddHttpClients(configuration)
    .RegisterMessaging(configuration)
    .AddDistributedLock()
    .UseCors(configuration)
    .AddSharedCryptoKeyForDecryptCookie(configuration)
    .AddCookie(configuration);

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

string corsPolicy = configuration["CORS:PolicyName"] ?? "AllowFrontend";

app.UseHttpsRedirection();
app.UseRouting();
app.UseSerilogRequestLogging();
app.UseCors(corsPolicy);
app.UseAuthentication(); 
app.UseAuthorization();  
app.MapEndpoints(executingAssembly);

app.Logger.LogInformation("Приложение успешно запустилось и готово к работе! 🚀");

app.Run();