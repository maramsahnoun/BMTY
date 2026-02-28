// Gestion du formulaire d'inscription (appel API backend)
document.getElementById("registerForm")?.addEventListener("submit", async function (event) {
  event.preventDefault(); // Empêche le rechargement de la page

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  if (!username || !email || !password || !confirmPassword) {
    alert("Tous les champs sont obligatoires !");
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Veuillez entrer une adresse email valide !");
    return;
  }

  if (password.length < 6) {
    alert("Le mot de passe doit contenir au moins 6 caractères !");
    return;
  }

  if (password !== confirmPassword) {
    alert("Les mots de passe ne correspondent pas !");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      alert(error.message || "Erreur lors de l'inscription.");
      return;
    }

    
    window.location.href = "../html/login.html";
  } catch (err) {
    console.error(err);
    alert("Erreur de connexion au serveur. Vérifiez que le backend tourne (http://localhost:5000).");
  }
});

// Gestion du formulaire de connexion
document.getElementById("loginForm")?.addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche le rechargement de la page

  // Récupération des champs du formulaire
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Récupération des informations utilisateur depuis localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // Validation : Vérifier si l'utilisateur existe
  if (!user || user.email !== email || user.password !== password) {
    alert("Email ou mot de passe incorrect !");
    return;
  }

  // Succès
  alert(`Connexion réussie !\nBienvenue, ${user.username} !`);
  console.log("Utilisateur connecté :", user);

  // Redirection vers la page des choix
  window.location.href = "../html/choix.html";
});
