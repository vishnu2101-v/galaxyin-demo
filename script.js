
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// GALAXY IN MENU DATA
// These are sample prices. Replace with actual restaurant prices.

const menuData = {
  starters: {
    title: "Starters",
    items: [
      { name: "Veg Manchurian", price: 160 },
      { name: "Paneer 65", price: 190 },
      { name: "Chicken 65", price: 220 },
      { name: "Chicken Manchurian", price: 240 },
      { name: "Chilli Chicken", price: 230 },
      { name: "Apollo Fish", price: 280 }
    ]
  },

  main: {
    title: "Main Course",
    items: [
      { name: "Paneer Butter Masala", price: 220 },
      { name: "Kadai Paneer", price: 210 },
      { name: "Butter Chicken", price: 280 },
      { name: "Chicken Curry", price: 240 },
      { name: "Mutton Curry", price: 340 },
      { name: "Dal Tadka", price: 160 }
    ]
  },

  biryani: {
    title: "Rice & Biryani",
    items: [
      { name: "Veg Biryani", price: 180 },
      { name: "Paneer Biryani", price: 220 },
      { name: "Chicken Dum Biryani", price: 250 },
      { name: "Chicken Fry Piece Biryani", price: 270 },
      { name: "Chicken Boneless Biryani", price: 290 },
      { name: "Mutton Biryani", price: 350 },
      { name: "Egg Biryani", price: 190 },
      { name: "Jeera Rice", price: 150 },
      { name: "Plain Rice", price: 100 }
    ]
  },

  desserts: {
    title: "Desserts",
    items: [
      { name: "Gulab Jamun", price: 80 },
      { name: "Double Ka Meetha", price: 100 },
      { name: "Apricot Delight", price: 130 },
      { name: "Vanilla Ice Cream", price: 90 },
      { name: "Chocolate Brownie", price: 140 }
    ]
  }
};

let cart = [];

const categoryMenu = document.getElementById("category-menu");
const categoryTitle = document.getElementById("category-title");
const categoryItems = document.getElementById("category-items");

// SHOW CATEGORY
window.showCategory = function(category) {
  const selected = menuData[category];

  if (!selected || !categoryMenu) return;

  categoryMenu.classList.add("active");
  categoryTitle.textContent = selected.title;

  categoryItems.innerHTML = selected.items.map((item, index) => `
    <div class="menu-item">
      <div>
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
      </div>
      <button onclick="addToCart('${category}', ${index})">
        ADD +
      </button>
    </div>
  `).join("");

  renderCart();

  categoryMenu.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};

// ADD TO CART
window.addToCart = function(category, index) {
  const item = menuData[category].items[index];

  const existing = cart.find(
    product => product.name === item.name
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: item.name,
      price: item.price,
      quantity: 1
    });
  }

  renderCart();
};

// CART DISPLAY
function renderCart() {
  let cartBox = document.getElementById("galaxy-cart");

  if (!cartBox) {
    cartBox = document.createElement("div");
    cartBox.id = "galaxy-cart";
    categoryMenu.appendChild(cartBox);
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartBox.innerHTML = `
    <div class="cart-heading">
      <h2>Your Order</h2>
      <p>${cart.length} different items</p>
    </div>

    ${cart.length === 0
      ? "<p>Your cart is empty. Add your favourite dishes!</p>"
      : cart.map((item, index) => `
        <div class="menu-item">
          <div>
            <h3>${item.name}</h3>
            <p>₹${item.price} × ${item.quantity}</p>
          </div>

          <div class="cart-controls">
            <button onclick="changeQuantity(${index}, -1)">−</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, 1)">+</button>
          </div>
        </div>
      `).join("")
    }

    <h3 class="cart-total">Total: ₹${total}</h3>

    <button class="order-whatsapp" onclick="sendOrder()"
      ${cart.length === 0 ? "disabled" : ""}>
      ORDER ON WHATSAPP
    </button>
  `;
}

// CHANGE QUANTITY
window.changeQuantity = function(index, change) {
  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  renderCart();
};

// SEND WHATSAPP ORDER
window.sendOrder = function() {
  if (cart.length === 0) return;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  let message = "Hello Galaxy In! I want to place an order:\n\n";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`;
  });

  message += `\nTotal Amount: ₹${total}`;
  message += "\n\nPlease confirm my order.";

  const whatsappURL =
    "https://wa.me/918520831533?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
};
