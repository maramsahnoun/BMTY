// Gestion de la connexion via l'API backend
document.getElementById("loginForm")?.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Veuillez remplir l'email et le mot de passe.");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      alert("Email ou mot de passe incorrect.");
      return;
    }

    // Succès : on redirige directement sans afficher d'alerte
    await response.json().catch(() => ({}));
    window.location.href = "../html/choix.html"; // Redirige vers la page des choix
  } catch (err) {
    console.error(err);
    alert("Erreur de connexion au serveur. Vérifiez que le backend tourne (http://localhost:5000).");
  }
});
