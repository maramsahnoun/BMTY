// Recherche et filtrage des voitures / pièces
document.getElementById("searchForm").addEventListener("submit", function (event) {
  event.preventDefault(); // Empêche le rechargement de la page

  const query = document.getElementById("searchInput").value.toLowerCase().trim();

  // Récupérer tous les éléments de la grille (colonnes) pour éviter les "trous" visuels
  const items = document.querySelectorAll("#car-list > .col-md-4");

  items.forEach((item) => {
    const card = item.querySelector(".card");
    const titleElement = card.querySelector(".card-title");
    const descriptionElement = card.querySelector(".card-text");

    const title = titleElement ? titleElement.textContent.toLowerCase() : "";
    const description = descriptionElement ? descriptionElement.textContent.toLowerCase() : "";

    // Si la barre est vide, on réaffiche tout
    if (!query) {
      item.style.display = "";
      return;
    }

    // Vérifie si le titre ou la description correspond à la recherche
    if (title.includes(query) || description.includes(query)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});
  
  // Changement de couleur de la voiture
  function changeCarColor(button, imagePath) {
    // Trouve l'image de la voiture associée au bouton
    const card = button.closest(".card");
    const carImage = card.querySelector(".card-img-top");
  
    // Change la source de l'image pour refléter la couleur choisie
    carImage.src = imagePath;
  }
  function openPopup(title, description, imageSrc, price, specs) {
    const popup = document.getElementById("carDetailsPopup");
    document.getElementById("popupCarTitle").textContent = title;
    document.getElementById("popupCarDescription").textContent = description;
    document.getElementById("popupCarImage").src = imageSrc;
    document.getElementById("popupCarPrice").textContent = `Prix : ${price}`;
  
    // Ajout des spécifications
    document.getElementById("popupCarEngine").textContent = specs.moteur;
    document.getElementById("popupCarPower").textContent = specs.puissance;
    document.getElementById("popupCarConsumption").textContent = specs.consommation;
  
    // Ajout des options
    const optionList = document.getElementById("popupCarOptionList");
    optionList.innerHTML = ""; // Réinitialiser la liste des options
    specs.options.forEach((option) => {
      const li = document.createElement("li");
      li.textContent = option;
      optionList.appendChild(li);
    });
  
    popup.classList.add("show");
  }
// Fonction pour fermer le popup
function closePopup() {
  const popup = document.getElementById('carDetailsPopup');
  popup.classList.remove('show');
}

// Fonction pour générer un devis
function generateQuote() {
  alert('Devis généré pour les articles du panier');
}

// Fonction pour planifier un essai
function scheduleTestDrive() {
  alert('Essai planifié pour les articles du panier');
}

let cart = [];

// Fonction pour ouvrir le panier
function openCartPopup() {
    const cartPopup = document.getElementById('cartPopup');
    cartPopup.style.display = 'flex';
    updateCartDisplay();
}

// Fonction pour fermer le panier
function closeCartPopup() {
    const cartPopup = document.getElementById('cartPopup');
    cartPopup.style.display = 'none';
}

// Fonction pour ajouter au panier
function addToCart(name, price) {
    const priceValue = parseInt(price.replace(/[^0-9]/g, ''));
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: priceValue,
            quantity: 1
        });
    }
    
    updateCartDisplay();
}

// Fonction pour supprimer du panier (par index)
function removeFromCart(index) {
    if (index < 0 || index >= cart.length) return;
    cart.splice(index, 1);
    updateCartDisplay();
}

// Fonction pour mettre à jour l'affichage
function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    let totalQuantity = 0;
    let totalPrice = 0;
    
    cartItems.innerHTML = cart.map((item, index) => {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;
        
        return `
            <div class="cart-item">
                <span>${item.name}</span>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${index}, 1)">+</button>
                    <span>${item.price * item.quantity} DT</span>
                    <button class="btn-remove" onclick="removeFromCart(${index})">
                        <i class="fas fa-trash"></i> Supprimer
                    </button>
                </div>
            </div>
        `;
    }).join('');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
    }
    
    cartCount.textContent = totalQuantity;
    cartTotal.textContent = `${totalPrice} DT`;
}

// Fonction pour mettre à jour la quantité (par index)
function updateQuantity(index, delta) {
    const item = cart[index];
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(index);
    } else {
        updateCartDisplay();
    }
}

// Fonction pour valider la commande
function checkout() {
    if (!cart || cart.length === 0) {
        alert('Votre panier est vide. Veuillez ajouter des articles avant de passer commande.');
        return;
    }

    const isConfirmed = confirm('Voulez-vous valider votre commande ?');
    
    if (isConfirmed) {
        alert('Commande validée avec succès !');
        cart = [];
        updateCartDisplay();
        closeCartPopup();
    }
}

// Initialisation des événements
document.addEventListener('DOMContentLoaded', function() {
    const cartButton = document.getElementById('cartButton');
    if (cartButton) {
        cartButton.addEventListener('click', openCartPopup);
    }
});