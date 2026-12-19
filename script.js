const menuItems = [
  // Pizza
  { id: 1, name: "Margherita Pizza", category: "Pizza", price: 299, emoji: "🍕", desc: "Classic tomato sauce, fresh mozzarella & basil." },
  { id: 2, name: "Paneer Tikka Pizza", category: "Pizza", price: 379, emoji: "🍕", desc: "Smoky paneer cubes, onions, capsicum & cheese." },
  // Burgers
  { id: 3, name: "Classic Veg Burger", category: "Burgers", price: 149, emoji: "🍔", desc: "Crispy patty, lettuce, tomato & house mayo." },
  { id: 4, name: "Spicy Chicken Burger", category: "Burgers", price: 219, emoji: "🍔", desc: "Crunchy chicken fillet with fiery sauce." },
  // Sushi
  { id: 5, name: "California Roll", category: "Sushi", price: 420, emoji: "🍣", desc: "8 pieces with avocado, cucumber & sesame." },
  { id: 6, name: "Salmon Nigiri", category: "Sushi", price: 540, emoji: "🍣", desc: "6 pieces of fresh salmon over seasoned rice." },
  // Noodles
  { id: 7, name: "Hakka Noodles", category: "Noodles", price: 189, emoji: "🍜", desc: "Wok-tossed noodles with crisp veggies & soy." },
  { id: 8, name: "Spicy Ramen Bowl", category: "Noodles", price: 319, emoji: "🍜", desc: "Rich broth, soft-boiled egg & spring onions." },
  // Salads
  { id: 9, name: "Greek Salad", category: "Salads", price: 229, emoji: "🥗", desc: "Olives, feta cheese, cucumber & cherry tomatoes." },
  { id: 10, name: "Caesar Salad", category: "Salads", price: 249, emoji: "🥗", desc: "Romaine lettuce, croutons & parmesan dressing." },
  // Desserts
  { id: 11, name: "Chocolate Truffle Cake", category: "Desserts", price: 199, emoji: "🍰", desc: "Rich dark chocolate layered pastry." },
  { id: 12, name: "Cheesecake Slice", category: "Desserts", price: 249, emoji: "🍰", desc: "Creamy baked cheesecake with berry glaze." },
  // Beverages
  { id: 13, name: "Mango Mocktail", category: "Beverages", price: 129, emoji: "🍹", desc: "Chilled mango, mint & sparkling soda." },
  { id: 14, name: "Iced Lemon Tea", category: "Beverages", price: 99, emoji: "🍹", desc: "Refreshing citrus tea served over ice." }
];

const statusSequence = ["Pending", "Preparing", "Out for Delivery", "Delivered"];

let activeCategory = "All";
let searchQuery = "";
let cart = [];
let currentOrderStatus = null;
let activeOrderId = null;

// Render Food Grid
function renderMenu() {
  const grid = document.getElementById("food-grid");
  const title = document.getElementById("menu-title");

  const filtered = menuItems.filter((item) => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  title.textContent = activeCategory === "All" ? "All Items" : activeCategory;

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="muted">No items found.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (item) => `
      <div class="food-card">
        <div>
          <div class="food-emoji">${item.emoji}</div>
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

// Cart Management
function addToCart(id) {
  const item = menuItems.find((m) => m.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

function updateQty(id, delta) {
  const entry = cart.find((c) => c.id === id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items");
  const countEl = document.getElementById("cart-count");
  const subtotalEl = document.getElementById("subtotal");
  const deliveryEl = document.getElementById("delivery-fee");
  const totalEl = document.getElementById("grand-total");

  const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const delivery = subtotal > 0 ? 40 : 0;

  countEl.textContent = totalCount;
  subtotalEl.textContent = `₹${subtotal}`;
  deliveryEl.textContent = `₹${delivery}`;
  totalEl.textContent = `₹${subtotal + delivery}`;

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

function toggleCart() {
  document.getElementById("checkout-section").scrollIntoView({ behavior: "smooth" });
}

// Place Order & Order Status
function placeOrder() {
  const feedback = document.getElementById("order-feedback");
  if (cart.length === 0) {
    feedback.style.color = "#dc2626";
    feedback.textContent = "Please add at least one item to your cart first.";
    return;
  }

  const payment = document.querySelector('input[name="payment"]:checked').value;
  activeOrderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
  currentOrderStatus = "Pending";

  document.getElementById("order-id-label").textContent =
    `Order ${activeOrderId} • Paid via ${payment}`;
  feedback.style.color = "#16a34a";
  feedback.textContent = `Order ${activeOrderId} placed via ${payment}! Status: ⏳ Pending`;

  cart = [];
  renderCart();
  updateStatusUI();
  document.getElementById("status-section").scrollIntoView({ behavior: "smooth" });
}

function updateStatusUI() {
  document.querySelectorAll(".status-step").forEach((step) => {
    step.classList.remove("active", "cancelled");
    const status = step.dataset.status;

    if (currentOrderStatus === "Cancelled" && status === "Cancelled") {
      step.classList.add("cancelled");
    } else if (currentOrderStatus === status) {
      step.classList.add("active");
    }
  });
}

function nextStatus() {
  if (!activeOrderId || currentOrderStatus === "Cancelled") return;
  const idx = statusSequence.indexOf(currentOrderStatus);
  if (idx >= 0 && idx < statusSequence.length - 1) {
    currentOrderStatus = statusSequence[idx + 1];
    updateStatusUI();
  }
}

function cancelOrder() {
  if (!activeOrderId || currentOrderStatus === "Delivered") return;
  currentOrderStatus = "Cancelled";
  updateStatusUI();
}

// Event Listeners
document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderMenu();
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

// Initial Load
renderMenu();
renderCart();
