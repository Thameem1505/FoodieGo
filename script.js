const menuItems = [
  // Pizza
  { id: 1, name: "Margherita Pizza", main: "Pizza", category: "Veg Pizza", diet: "Veg", price: 249, emoji: "🍕", desc: "Classic tomato sauce, fresh mozzarella & basil." },
  { id: 2, name: "Farmhouse Pizza", main: "Pizza", category: "Veg Pizza", diet: "Veg", price: 329, emoji: "🍕", desc: "Loaded with onions, capsicum, mushroom & corn." },
  { id: 3, name: "Chicken Tikka Pizza", main: "Pizza", category: "Non-Veg Pizza", diet: "Non-Veg", price: 399, emoji: "🍕", desc: "Smoky tandoori chicken, onions & spiced sauce." },
  { id: 4, name: "Pepperoni Feast", main: "Pizza", category: "Non-Veg Pizza", diet: "Non-Veg", price: 449, emoji: "🍕", desc: "Double pepperoni slices over melted mozzarella." },
  { id: 5, name: "Cheese Burst Margherita", main: "Pizza", category: "Cheese & Stuffed Crust Pizza", diet: "Veg", price: 349, emoji: "🧀", desc: "Molten liquid cheese inside a crispy crust." },
  { id: 6, name: "Garlic Stuffed Crust BBQ Chicken", main: "Pizza", category: "Cheese & Stuffed Crust Pizza", diet: "Non-Veg", price: 479, emoji: "🧀", desc: "BBQ chicken topped with garlic herb stuffed crust." },

  // Burgers
  { id: 7, name: "Classic Aloo Tikki Burger", main: "Burgers", category: "Veg Burgers", diet: "Veg", price: 119, emoji: "🍔", desc: "Spiced potato patty, lettuce, tomato & house mayo." },
  { id: 8, name: "Crispy Paneer Burger", main: "Burgers", category: "Veg Burgers", diet: "Veg", price: 179, emoji: "🍔", desc: "Golden paneer fillet with tangy tandoori sauce." },
  { id: 9, name: "Spicy Zinger Chicken Burger", main: "Burgers", category: "Chicken Burgers", diet: "Non-Veg", price: 219, emoji: "🍗", desc: "Crunchy fried chicken breast with fiery mayo." },
  { id: 10, name: "Grilled Herb Chicken Burger", main: "Burgers", category: "Chicken Burgers", diet: "Non-Veg", price: 239, emoji: "🍗", desc: "Juicy grilled chicken with garlic aioli & greens." },
  { id: 11, name: "Double Cheese Veg Stack", main: "Burgers", category: "Double & Cheese Burgers", diet: "Veg", price: 199, emoji: "🧀", desc: "Two crispy veg patties with double cheddar." },
  { id: 12, name: "Double Chicken Cheeseburger", main: "Burgers", category: "Double & Cheese Burgers", diet: "Non-Veg", price: 289, emoji: "🧀", desc: "Two tender chicken patties with melted cheese." },

  // Sushi
  { id: 13, name: "Avocado Cucumber Roll", main: "Sushi", category: "Veg Sushi", diet: "Veg", price: 320, emoji: "🥒", desc: "8 pieces with creamy avocado, cucumber & sesame." },
  { id: 14, name: "Kappa Maki", main: "Sushi", category: "Veg Sushi", diet: "Veg", price: 280, emoji: "🥒", desc: "Traditional crisp cucumber sushi rolls." },
  { id: 15, name: "Salmon Nigiri", main: "Sushi", category: "Seafood & Salmon Sushi", diet: "Non-Veg", price: 540, emoji: "🍣", desc: "6 pieces of fresh salmon over seasoned rice." },
  { id: 16, name: "Classic Tuna Roll", main: "Sushi", category: "Seafood & Salmon Sushi", diet: "Non-Veg", price: 490, emoji: "🍣", desc: "8 pieces of fresh tuna wrapped in nori." },
  { id: 17, name: "Crispy Veg Tempura Roll", main: "Sushi", category: "Tempura & Spicy Rolls", diet: "Veg", price: 380, emoji: "🌶️", desc: "Crunchy veggie tempura with spicy mayo drizzle." },
  { id: 18, name: "Spicy Prawn Tempura Roll", main: "Sushi", category: "Tempura & Spicy Rolls", diet: "Non-Veg", price: 520, emoji: "🌶️", desc: "Crispy prawn tempura with fiery sriracha glaze." },

  // Noodles
  { id: 19, name: "Veg Hakka Noodles", main: "Noodles", category: "Veg Noodles", diet: "Veg", price: 179, emoji: "🍜", desc: "Wok-tossed noodles with crisp veggies & soy." },
  { id: 20, name: "Chilli Garlic Noodles", main: "Noodles", category: "Veg Noodles", diet: "Veg", price: 199, emoji: "🍜", desc: "Spicy street-style noodles with burnt garlic." },
  { id: 21, name: "Chicken Schezwan Noodles", main: "Noodles", category: "Chicken & Egg Noodles", diet: "Non-Veg", price: 239, emoji: "🍗", desc: "Fiery Schezwan sauce with shredded chicken." },
  { id: 22, name: "Egg Pepper Noodles", main: "Noodles", category: "Chicken & Egg Noodles", diet: "Non-Veg", price: 199, emoji: "🍗", desc: "Scrambled egg, cracked pepper & spring onions." },
  { id: 23, name: "Miso Veg Ramen", main: "Noodles", category: "Ramen & Soup Bowls", diet: "Veg", price: 299, emoji: "🥣", desc: "Savory miso broth, tofu, corn & bamboo shoots." },
  { id: 24, name: "Spicy Chicken Ramen", main: "Noodles", category: "Ramen & Soup Bowls", diet: "Non-Veg", price: 349, emoji: "🥣", desc: "Rich broth, soft-boiled egg & tender chicken." },

  // Salads
  { id: 25, name: "Greek Feta Salad", main: "Salads", category: "Garden & Greens", diet: "Veg", price: 229, emoji: "🥗", desc: "Olives, feta cheese, cucumber & cherry tomatoes." },
  { id: 26, name: "Classic Caesar Salad", main: "Salads", category: "Garden & Greens", diet: "Veg", price: 219, emoji: "🥗", desc: "Romaine lettuce, croutons & parmesan dressing." },
  { id: 27, name: "Paneer Tikka Protein Bowl", main: "Salads", category: "Protein Bowls", diet: "Veg", price: 279, emoji: "💪", desc: "Grilled paneer, chickpeas, quinoa & greens." },
  { id: 28, name: "Grilled Chicken Protein Bowl", main: "Salads", category: "Protein Bowls", diet: "Non-Veg", price: 319, emoji: "💪", desc: "Herb chicken breast, boiled egg & roasted veggies." },
  { id: 29, name: "Pesto Pasta Salad", main: "Salads", category: "Pasta & Grain Salads", diet: "Veg", price: 249, emoji: "🍝", desc: "Chilled fusilli, basil pesto & sun-dried tomatoes." },
  { id: 30, name: "Quinoa Avocado Bowl", main: "Salads", category: "Pasta & Grain Salads", diet: "Veg", price: 269, emoji: "🍝", desc: "Tri-color quinoa, avocado, lime & toasted seeds." },

  // Desserts
  { id: 31, name: "Chocolate Truffle Cake", main: "Desserts", category: "Cakes & Pastries", diet: "Veg", price: 189, emoji: "🍰", desc: "Rich dark chocolate layered pastry." },
  { id: 32, name: "Blueberry Cheesecake", main: "Desserts", category: "Cakes & Pastries", diet: "Veg", price: 249, emoji: "🍰", desc: "Creamy baked cheesecake with berry compote." },
  { id: 33, name: "Sizzling Walnut Brownie", main: "Desserts", category: "Brownies, Cookies & Ice Cream", diet: "Veg", price: 199, emoji: "🍦", desc: "Warm brownie topped with vanilla ice cream." },
  { id: 34, name: "Choco Chip Cookie Sundae", main: "Desserts", category: "Brownies, Cookies & Ice Cream", diet: "Veg", price: 169, emoji: "🍦", desc: "Freshly baked cookie with hot fudge & scoop." },
  { id: 35, name: "Gulab Jamun with Rabri", main: "Desserts", category: "Indian Sweets & Fusion Desserts", diet: "Veg", price: 149, emoji: "🍮", desc: "Warm gulab jamun soaked in saffron rabri." },
  { id: 36, name: "Rasmalai Tres Leches", main: "Desserts", category: "Indian Sweets & Fusion Desserts", diet: "Veg", price: 219, emoji: "🍮", desc: "Cardamom milk sponge cake topped with pistachios." },

  // Beverages
  { id: 37, name: "Madras Filter Coffee", main: "Beverages", category: "Hot Drinks", diet: "Veg", price: 79, emoji: "☕", desc: "Authentic South Indian frothy filter coffee." },
  { id: 38, name: "Masala Chai", main: "Beverages", category: "Hot Drinks", diet: "Veg", price: 69, emoji: "☕", desc: "Spiced Assam tea brewed with ginger & cardamom." },
  { id: 39, name: "Iced Lemon Tea", main: "Beverages", category: "Cold & Iced Drinks", diet: "Veg", price: 99, emoji: "🧋", desc: "Chilled citrus black tea with fresh mint." },
  { id: 40, name: "Classic Cold Coffee", main: "Beverages", category: "Cold & Iced Drinks", diet: "Veg", price: 129, emoji: "🧋", desc: "Creamy blended espresso served over ice." },
  { id: 41, name: "Virgin Mango Mojito", main: "Beverages", category: "Mocktails, Shakes & Juices", diet: "Veg", price: 139, emoji: "🍹", desc: "Ripe mango puree, mint, lime & sparkling soda." },
  { id: 42, name: "Belgian Chocolate Shake", main: "Beverages", category: "Mocktails, Shakes & Juices", diet: "Veg", price: 169, emoji: "🍹", desc: "Thick dark chocolate milkshake with cocoa crumble." }
];

const statusSequence = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

let activeMain = "All";
let activeCategory = "All";
let activeDiet = "All";
let searchQuery = "";
let sortBy = "default";
let cart = JSON.parse(localStorage.getItem("foodiego_cart") || "[]");
let activeOrder = JSON.parse(localStorage.getItem("foodiego_order") || "null");

function saveState() {
  localStorage.setItem("foodiego_cart", JSON.stringify(cart));
  localStorage.setItem("foodiego_order", JSON.stringify(activeOrder));
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function syncSubCategoryButtons() {
  document.querySelectorAll("#category-buttons .cat-btn").forEach((btn) => {
    const main = btn.dataset.main;
    const shouldShow = activeMain === "All" || main === "All" || main === activeMain;
    btn.classList.toggle("hidden", !shouldShow);
    btn.classList.toggle("active", btn.dataset.category === activeCategory);
  });
}

function renderMenu() {
  const grid = document.getElementById("food-grid");
  const title = document.getElementById("menu-title");
  const countEl = document.getElementById("item-count");

  let filtered = menuItems.filter((item) => {
    const matchMain = activeMain === "All" || item.main === activeMain;
    const matchSub = activeCategory === "All" || item.category === activeCategory;
    const matchDiet = activeDiet === "All" || item.diet === activeDiet;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchMain && matchSub && matchDiet && matchSearch;
  });

  if (sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);

  title.textContent =
    activeCategory !== "All"
      ? activeCategory
      : activeMain !== "All"
      ? activeMain
      : "All Items";
  countEl.textContent = `${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"} available`;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">No dishes match your filters. Try resetting search or diet filter.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="food-card">
        <div>
          <div class="food-top">
            <span class="food-emoji">${item.emoji}</span>
            <span class="diet-badge ${item.diet === "Veg" ? "veg" : "nonveg"}">
              ${item.diet === "Veg" ? "● VEG" : "● NON-VEG"}
            </span>
          </div>
          <div class="food-cat-label">${item.category}</div>
          <div class="food-name">${item.name}</div>
          <div class="food-desc">${item.desc}</div>
        </div>
        <div class="food-footer">
          <span class="food-price">₹${item.price}</span>
          <button class="add-btn" onclick="addToCart(${item.id})">+ Add</button>
        </div>
      </div>
    `
    )
    .join("");
}

function addToCart(id) {
  const item = menuItems.find((m) => m.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveState();
  renderCart();
}

function updateQty(id, delta) {
  const entry = cart.find((c) => c.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  saveState();
  renderCart();
}

function clearCart() {
  cart = [];
  saveState();
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const packaging = subtotal > 0 ? 20 : 0;
  const gst = Math.round(subtotal * 0.05);
  const delivery = subtotal > 0 ? 40 : 0;

  document.getElementById("cart-count").textContent = totalCount;
  document.getElementById("subtotal").textContent = `₹${subtotal}`;
  document.getElementById("packaging-fee").textContent = `₹${packaging}`;
  document.getElementById("gst-fee").textContent = `₹${gst}`;
  document.getElementById("delivery-fee").textContent = `₹${delivery}`;
  document.getElementById("grand-total").textContent = `₹${subtotal + packaging + gst + delivery}`;

  if (cart.length === 0) {
    container.innerHTML = `<p class="muted">Your cart is empty. Add items from the menu above.</p>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.emoji} ${item.name}</strong><br />
          <span class="muted">₹${item.price} × ${item.qty}</span>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function placeOrder() {
  const feedback = document.getElementById("order-feedback");
  if (cart.length === 0) {
    feedback.style.color = "#dc2626";
    feedback.textContent = "Please add at least one item to your cart first.";
    return;
  }

  const payment = document.querySelector('input[name="payment"]:checked').value;
  if (payment === "UPI") {
    const upiId = document.getElementById("upi-id").value.trim();
    if (!upiId || !upiId.includes("@")) {
      feedback.style.color = "#dc2626";
      feedback.textContent = "Please enter a valid UPI ID (e.g. name@upi).";
      return;
    }
  }

  const orderId = "FG-" + Math.floor(100000 + Math.random() * 900000);
  activeOrder = { id: orderId, payment, status: "Pending" };

  feedback.style.color = "#16a34a";
  feedback.textContent = `Order ${orderId} placed via ${payment}! Status: ⏳ Pending`;

  cart = [];
  saveState();
  renderCart();
  updateStatusUI();
  scrollToSection("status-section");
}

function updateStatusUI() {
  const label = document.getElementById("order-id-label");
  if (!activeOrder) {
    label.textContent = "No active order";
    return;
  }

  label.textContent = `Order ${activeOrder.id} • Paid via ${activeOrder.payment}`;
  document.querySelectorAll(".status-step").forEach((step) => {
    step.classList.remove("active", "cancelled");
    const status = step.dataset.status;
    if (activeOrder.status === "Cancelled" && status === "Cancelled") {
      step.classList.add("cancelled");
    } else if (activeOrder.status === status) {
      step.classList.add("active");
    }
  });
}

function nextStatus() {
  if (!activeOrder || activeOrder.status === "Cancelled") return;
  const idx = statusSequence.indexOf(activeOrder.status);
  if (idx >= 0 && idx < statusSequence.length - 1) {
    activeOrder.status = statusSequence[idx + 1];
    saveState();
    updateStatusUI();
  }
}

function cancelOrder() {
  if (!activeOrder || activeOrder.status === "Delivered") return;
  activeOrder.status = "Cancelled";
  saveState();
  updateStatusUI();
}

// Event Listeners
document.querySelectorAll(".main-cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".main-cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeMain = btn.dataset.main;
    activeCategory = "All";
    syncSubCategoryButtons();
    renderMenu();
  });
});

document.querySelectorAll("#category-buttons .cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    if (btn.dataset.main !== "All") {
      activeMain = btn.dataset.main;
      document.querySelectorAll(".main-cat-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.main === activeMain);
      });
    }
    syncSubCategoryButtons();
    renderMenu();
  });
});

document.querySelectorAll(".diet-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".diet-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeDiet = btn.dataset.diet;
    renderMenu();
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  sortBy = e.target.value;
  renderMenu();
});

document.querySelectorAll('input[name="payment"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.querySelectorAll(".payment-option").forEach((opt) => opt.classList.remove("selected"));
    radio.closest(".payment-option").classList.add("selected");
    document.getElementById("upi-field").classList.toggle("hidden", radio.value !== "UPI");
  });
});

// Read ?category= from URL (for links from index.html)
const urlParams = new URLSearchParams(window.location.search);
const paramCategory = urlParams.get("category");
if (paramCategory) {
  const matchBtn = Array.from(document.querySelectorAll("#category-buttons .cat-btn"))
    .find((b) => b.dataset.category === paramCategory);
  if (matchBtn) {
    activeCategory = paramCategory;
    activeMain = matchBtn.dataset.main;
    document.querySelectorAll(".main-cat-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.main === activeMain);
    });
  }
}

syncSubCategoryButtons();
renderMenu();
renderCart();
updateStatusUI();
