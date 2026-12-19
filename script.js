
const foodData = [
    {
        id: 1,
        name: "Margherita Pizza",
        price: 12.99,
        category: "pizza",
        image: "img/food/p1.jpg",
        description: "Classic pizza with tomato sauce, mozzarella, and basil"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        price: 14.99,
        category: "pizza",
        image: "img/category/pizza.jpg",
        description: "Pizza topped with pepperoni and mozzarella cheese"
    },
    {
        id: 3,
        name: "Cheeseburger",
        price: 9.99,
        category: "burger",
        image: "img/food/b1.jpg",
        description: "Juicy beef burger with cheese, lettuce, and tomato"
    },
    {
        id: 4,
        name: "Chicken Burger",
        price: 10.99,
        category: "burger",
        image: "img/category/burger.jpg",
        description: "Grilled chicken breast with special sauce"
    },
    {
        id: 5,
        name: "Club Sandwich",
        price: 8.99,
        category: "sandwich",
        image: "img/food/s1.jpg",
        description: "Triple-decker sandwich with fresh vegetables"
    },
    {
        id: 6,
        name: "Veggie Sandwich",
        price: 7.99,
        category: "sandwich",
        image: "img/category/sandwich.jpg",
        description: "Fresh vegetables with hummus and sprouts"
    }
];

// ==========================================
// GLOBAL VARIABLES
// ==========================================

let cart = [];

const getElement = (id) => document.getElementById(id);

const storage = {
    get(key, fallback = []) {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch (error) {
            console.error("Storage read error:", error);
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error("Storage write error:", error);
            alert("Unable to save data. Please check your browser storage.");
        }
    }
};

// ==========================================
// INITIALIZE FOODIEGO
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    loadCartFromLocalStorage();

    displayFeaturedFoods();
    displayMenuFoods();
    setupFilterButtons();
    updateCartUI();
    setupCartEvents();
    setupContactForm();

});

// ==========================================
// DISPLAY FEATURED FOODS
// ==========================================

function displayFeaturedFoods() {

    const container = getElement("featuredFoods");

    if (!container) return;

    container.innerHTML = "";

    foodData.slice(0, 3).forEach(food => {

        const card = createFoodCard(food);

        container.appendChild(card);

    });

}

// ==========================================
// CREATE FOOD CARD
// ==========================================

function createFoodCard(food) {

    const card = document.createElement("div");

    card.className = "food-card";

    card.innerHTML = `
        <img src="${food.image}" alt="${food.name}"
             onerror="this.style.display='none'">

        <div class="food-info">

            <h3>${food.name}</h3>

            <p>${food.description}</p>

            <span class="price">
                $${food.price.toFixed(2)}
            </span>

            <button class="add-to-cart" data-id="${food.id}">
                Add to Cart
            </button>

        </div>
    `;

    return card;

}

// ==========================================
// ADD FOOD TO CART
// ==========================================

function addToCart(foodId) {

    const food = foodData.find(item => item.id === foodId);

    if (!food) return;

    const existingItem = cart.find(item => item.id === foodId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            image: food.image,
            quantity: 1
        });

    }

    saveCartToLocalStorage();

    updateCartUI();

    alert(`${food.name} added to your FoodieGo cart!`);

}

// ==========================================
// REMOVE FOOD FROM CART
// ==========================================

function removeFromCart(foodId) {

    cart = cart.filter(item => item.id !== foodId);

    saveCartToLocalStorage();

    updateCartUI();

}

// ==========================================
// UPDATE FOOD QUANTITY
// ==========================================

function updateQuantity(foodId, change) {

    const item = cart.find(item => item.id === foodId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(foodId);

    } else {

        saveCartToLocalStorage();

        updateCartUI();

    }

}

// ==========================================
// UPDATE CART UI
// ==========================================

function updateCartUI() {

    const cartItems = getElement("cartItems");
    const cartTotal = getElement("cartTotal");
    const cartCount = document.querySelector(".cart-count");

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cartTotal) {
        cartTotal.textContent = total.toFixed(2);
    }

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart-message">
                Your FoodieGo cart is empty!
            </p>
        `;

        return;

    }

    cartItems.innerHTML = "";

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="item-info">

                <h4>${item.name}</h4>

                <p class="item-price">
                    $${item.price.toFixed(2)} each
                </p>

            </div>

            <div class="item-quantity">

                <button class="quantity-btn minus"
                        data-id="${item.id}">-</button>

                <span class="quantity">${item.quantity}</span>

                <button class="quantity-btn plus"
                        data-id="${item.id}">+</button>

            </div>

            <p class="item-total">
                $${itemTotal.toFixed(2)}
            </p>

            <button class="remove-item"
                    data-id="${item.id}">×</button>
        `;

        cartItems.appendChild(cartItem);

    });

}

// ==========================================
// CART EVENT HANDLING
// ==========================================

function setupCartEvents() {

    const cartLink = getElement("cartLink");
    const cartModal = getElement("cartModal");
    const closeCart = getElement("closeCart");
    const checkoutBtn = getElement("checkoutBtn");

    if (cartLink) {

        cartLink.addEventListener("click", event => {

            event.preventDefault();

            openCart();

        });

    }

    if (closeCart) {
        closeCart.addEventListener("click", closeCartModal);
    }

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", checkout);
    }

    if (cartModal) {

        cartModal.addEventListener("click", event => {

            if (event.target === cartModal) {
                closeCartModal();
            }

        });

    }

    document.addEventListener("click", event => {

        const button = event.target.closest("button");

        if (!button) return;

        const foodId = Number(button.dataset.id);

        if (button.classList.contains("add-to-cart")) {

            addToCart(foodId);

        }

        if (button.classList.contains("quantity-btn")) {

            const change = button.classList.contains("plus") ? 1 : -1;

            updateQuantity(foodId, change);

        }

        if (button.classList.contains("remove-item")) {

            removeFromCart(foodId);

        }

    });

}

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function openCart() {

    const cartModal = getElement("cartModal");

    if (cartModal) {
        cartModal.style.display = "flex";
    }

}

function closeCartModal() {

    const cartModal = getElement("cartModal");

    if (cartModal) {
        cartModal.style.display = "none";
    }

}

// ==========================================
// CHECKOUT
// ==========================================

function checkout() {

    if (cart.length === 0) {

        alert("Your FoodieGo cart is empty!");

        return;

    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const order = {

        orderId: "FG" + Date.now(),

        items: cart.map(item => ({ ...item })),

        total: Number(total.toFixed(2)),

        timestamp: new Date().toISOString()

    };

    const orders = storage.get("orders", []);

    orders.push(order);

    storage.set("orders", orders);

    generateBillPreview(order);

    cart = [];

    saveCartToLocalStorage();

    updateCartUI();

    closeCartModal();

}

// ==========================================
// GENERATE FOODIEGO BILL
// ==========================================

function generateBillPreview(order) {

    let billContent = `
=====================================
              FOODIEGO
          ORDER RECEIPT
=====================================

Order ID: ${order.orderId}

Date: ${new Date(order.timestamp).toLocaleString()}

-------------------------------------
ITEM DETAILS
-------------------------------------

`;

    order.items.forEach(item => {

        const itemTotal = (item.price * item.quantity).toFixed(2);

        billContent += `
${item.name}

$${item.price.toFixed(2)} x ${item.quantity} = $${itemTotal}

-------------------------------------
`;

    });

    billContent += `
TOTAL AMOUNT: $${order.total.toFixed(2)}

=====================================

Thank you for choosing FoodieGo!

       HAPPY EATING!
=====================================
`;

    showBillPreview(billContent, order);

}

// ==========================================
// SHOW BILL PREVIEW
// ==========================================

function showBillPreview(billContent, order) {

    let billModal = getElement("billModal");

    if (!billModal) {

        billModal = document.createElement("div");

        billModal.id = "billModal";

        billModal.className = "cart-modal";

        billModal.innerHTML = `

            <div class="cart-content" style="width:90%;max-width:700px">

                <div class="cart-header">

                    <h2>FoodieGo - Order Receipt</h2>

                    <span class="close-btn" id="closeBill">&times;</span>

                </div>

                <div class="cart-body" style="padding:20px">

                    <pre id="billPreview"
                         style="white-space:pre-wrap;font-family:monospace;
                         background:#f8f9fa;padding:20px;
                         border-radius:5px;max-height:400px;
                         overflow-y:auto"></pre>

                    <div class="cart-footer"
                         style="display:flex;gap:10px;justify-content:center">

                        <button class="btn-primary" id="downloadTxt">
                            Download TXT
                        </button>

                        <button class="btn-primary" id="downloadPdf">
                            Print / Save PDF
                        </button>

                        <button class="btn-primary" id="closeBillBtn">
                            Close
                        </button>

                    </div>

                </div>

            </div>

        `;

        document.body.appendChild(billModal);

        getElement("closeBill").addEventListener("click", closeBillModal);

        getElement("closeBillBtn").addEventListener("click", closeBillModal);

        getElement("downloadTxt").addEventListener("click", () => {
            downloadBillAsTxt(billContent, order);
        });

        getElement("downloadPdf").addEventListener("click", () => {
            downloadBillAsPdf(billContent);
        });

        billModal.addEventListener("click", event => {

            if (event.target === billModal) {
                closeBillModal();
            }

        });

    }

    getElement("billPreview").textContent = billContent;

    billModal.style.display = "flex";

}

function closeBillModal() {

    const modal = getElement("billModal");

    if (modal) {
        modal.style.display = "none";
    }

}

// ==========================================
// DOWNLOAD BILL AS TXT
// ==========================================

function downloadBillAsTxt(billContent, order) {

    const blob = new Blob(
        [billContent],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = `FoodieGo-Bill-${order.orderId}.txt`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

}

// ==========================================
// DOWNLOAD / PRINT BILL AS PDF
// ==========================================

function downloadBillAsPdf(billContent) {

    const printWindow = window.open("", "_blank");

    if (!printWindow) {

        alert("Please allow pop-ups to print your FoodieGo bill.");

        return;

    }

    const safeContent = document.createElement("div");

    safeContent.textContent = billContent;

    const pre = printWindow.document.createElement("pre");

    pre.textContent = safeContent.textContent;

    pre.style.cssText =
        "font-family:monospace;white-space:pre-wrap;padding:25px";

    printWindow.document.title = "FoodieGo Receipt";

    printWindow.document.body.appendChild(pre);

    const style = printWindow.document.createElement("style");

    style.textContent = `
        @media print {
            body { font-family: monospace; }
        }
    `;

    printWindow.document.head.appendChild(style);

    printWindow.focus();

    printWindow.print();

}

// ==========================================
// LOCAL STORAGE
// ==========================================

function saveCartToLocalStorage() {

    storage.set("cart", cart);

}

function loadCartFromLocalStorage() {

    const savedCart = storage.get("cart", []);

    cart = Array.isArray(savedCart)
        ? savedCart.filter(item =>
            item &&
            Number.isInteger(item.id) &&
            Number.isFinite(item.price) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0 &&
            foodData.some(food => food.id === item.id)
        )
        : [];

}

// ==========================================
// MENU PAGE
// ==========================================

function displayMenuFoods(category = "all") {

    const menuFoods = getElement("menuFoods");

    if (!menuFoods) return;

    menuFoods.innerHTML = "";

    const filteredFoods = category === "all"
        ? foodData
        : foodData.filter(food => food.category === category);

    filteredFoods.forEach(food => {

        menuFoods.appendChild(createFoodCard(food));

    });

}

// ==========================================
// MENU FILTER BUTTONS
// ==========================================

function setupFilterButtons() {

    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            const category = button.dataset.category || "all";

            displayMenuFoods(category);

        });

    });

}

// ==========================================
// CONTACT FORM
// ==========================================

function setupContactForm() {

    const contactForm = getElement("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = getElement("name")?.value.trim();
        const email = getElement("email")?.value.trim();
        const message = getElement("message")?.value.trim();

        if (!name || !email || !message) {

            alert("Please fill in all fields.");

            return;

        }

        const contactMessage = {

            name,
            email,
            message,

            timestamp: new Date().toISOString()

        };

        const messages = storage.get("contactMessages", []);

        messages.push(contactMessage);

        storage.set("contactMessages", messages);

        contactForm.reset();

        alert("Thank you for contacting FoodieGo! We will get back to you soon.");

    });

}
