using BmwFanHub.Api.Services;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BmwFanHub.Api;

// Modèles simples
public record Car(
    int Id,
    string Name,
    string Description,
    string Image,
    decimal Price
);

public record Part(
    int Id,
    string Name,
    string Description,
    string Image,
    decimal Price
);

public record RegisterRequest(string Username, string Email, string Password);
public record LoginRequest(string Email, string Password);

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        // Services
        builder.Services.AddEndpointsApiExplorer();

        // Service MongoDB pour les utilisateurs
        builder.Services.AddSingleton<UserService>();

        // CORS pour permettre les appels depuis ton frontend (fichiers HTML/JS)
        builder.Services.AddCors(options =>
        {
            options.AddDefaultPolicy(policy =>
                policy
                    .AllowAnyOrigin()
                    .AllowAnyHeader()
                    .AllowAnyMethod());
        });

        var app = builder.Build();

        app.UseCors();

        app.UseHttpsRedirection();

        // Données en mémoire (voitures / pièces)
        var cars = new List<Car>
        {
            new(1, "BMW Série 1", "Un design sportif pour les aventures urbaines.", "../resources/bmw-series-1.png", 150_900),
            new(2, "BMW Série 2", "La performance compacte, élégante et puissante.", "../resources/bmw2noir.jpg", 180_900),
            new(3, "BMW Série 3", "Une berline de luxe conçue pour les passionnés.", "../resources/bmw3noir.png", 200_900),
            new(4, "BMW X1", "Le SUV compact et agile, idéal pour les aventures urbaines.", "../resources/X1NOIR.png", 220_900),
            new(5, "BMW X5", "Le SUV de luxe qui allie puissance et raffinement.", "../resources/X5NOIR.jpg", 300_900),
            new(6, "BMW X7", "Le summum du luxe et de l'espace, une expérience premium ultime.", "../resources/X7NOIR.jpg", 350_900),
            new(7, "BMW M2", "La sportive compacte ultime, conçue pour les sensations fortes.", "../resources/M2NOIR.webp", 280_900),
            new(8, "BMW M4 Competition", "L'incarnation de la performance pure, un coupé sportif d'exception.", "../resources/m4noir.jpg", 320_900),
            new(9, "BMW M8 Competition", "Le grand tourisme le plus puissant de BMW, luxe et performances ultimes.", "../resources/m8noir.jpg", 400_900)
        };

        var parts = new List<Part>
        {
            new(1, "Batterie BMW Série 1", "Batterie AGM 12V 80Ah 800A pour BMW Série 1.", "../resources/btr-s1.jpg", 690),
            new(2, "Batterie BMW X5", "Batterie AGM 12V 105Ah 950A pour BMW X5.", "../resources/btr-x5.jpg", 950),
            new(3, "Amortisseur BMW M4", "Amortisseur Sport M Performance pour BMW M4.", "../resources/amort-m4.jpg", 900),
            new(4, "Amortisseur BMW X1", "Amortisseur avant d'origine pour BMW X1.", "../resources/amort-x1.jpg", 450),
            new(5, "Radiateur BMW Série 3", "Radiateur de refroidissement moteur pour BMW Série 3.", "../resources/rad-s3.jpg", 590)
        };

        // Endpoints

        // Liste des voitures
        app.MapGet("/api/cars", () =>
        {
            return Results.Ok(cars);
        });

        // Liste des pièces
        app.MapGet("/api/parts", () =>
        {
            return Results.Ok(parts);
        });

        // Inscription (enregistrement dans MongoDB)
        app.MapPost("/api/auth/register", async (RegisterRequest request, UserService userService) =>
        {
            var existing = await userService.GetByEmailAsync(request.Email);
            if (existing is not null)
            {
                return Results.BadRequest(new { message = "Cet email est déjà utilisé." });
            }

            await userService.CreateAsync(request.Username, request.Email, request.Password);
            return Results.Ok(new { message = "Utilisateur enregistré avec succès." });
        });

        // Connexion (vérification dans MongoDB)
        app.MapPost("/api/auth/login", async (LoginRequest request, UserService userService) =>
        {
            var user = await userService.GetByEmailAndPasswordAsync(request.Email, request.Password);
            if (user is null)
            {
                return Results.Unauthorized();
            }

            // On renvoie juste un objet simple (pas de vrai token pour l'instant)
            return Results.Ok(new { message = "Connexion réussie.", username = user.Username });
        });

        app.Run();
    }
}

