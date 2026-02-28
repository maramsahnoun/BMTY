using BmwFanHub.Api.Models;
using MongoDB.Driver;

namespace BmwFanHub.Api.Services;

public class UserService
{
    private readonly IMongoCollection<User> _users;

    public UserService()
    {
        // Configuration simple pour démarrer : base locale MongoDB
        // Modifie la chaîne de connexion ou le nom de base/collection si besoin.
        var client = new MongoClient("mongodb://localhost:27017");
        var database = client.GetDatabase("BmwFanHubDb");
        _users = database.GetCollection<User>("Users");
    }

    public Task<User?> GetByEmailAsync(string email) =>
        _users.Find(u => u.Email == email).FirstOrDefaultAsync();

    public async Task<User> CreateAsync(string username, string email, string password)
    {
        var user = new User
        {
            Username = username,
            Email = email,
            Password = password // Pour un vrai projet : stocker un hash
        };

        await _users.InsertOneAsync(user);
        return user;
    }

    public Task<User?> GetByEmailAndPasswordAsync(string email, string password) =>
        _users.Find(u => u.Email == email && u.Password == password).FirstOrDefaultAsync();
}


