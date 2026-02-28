using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace BmwFanHub.Api.Models;

public class User
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string Id { get; set; } = string.Empty;

    public string Username { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    // Pour un vrai projet, il faudrait stocker un hash de mot de passe
    public string Password { get; set; } = string.Empty;
}


