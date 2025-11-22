console.clear();

const API_BASE_URL = "http://localhost:8000";

// ------------------- COOKIE HANDLING -------------------

function getCartIDs() {
    if (document.cookie.indexOf("orderId=") === -1) return [];

    const raw = document.cookie.split(",")[0].replace("orderId=", "").trim();
    if (!raw) return [];

    return raw.split(" ");
}

function getCartCounter() {
    if (document.cookie.indexOf("counter=") === -1) return 0;
    return Number(document.cookie.split(",")[1].split("=")[1]);
}

// ------------------- DYNAMIC CART ITEM -------------------

function dynamicCartSection(product, quantity) {
    const cartContainer = document.getElementById('cartContainer');

    let boxDiv = document.createElement('div');
    boxDiv.id = 'box';

    let img = document.createElement('img');
    img.src = product.image || product.preview;
    boxDiv.appendChild(img);

    let h3 = document.createElement('h3');
    h3.innerText = product.title || product.name + ' × ' + quantity;
    boxDiv.appendChild(h3);

    let h4 = document.createElement('h4');
    h4.innerText = 'Amount: Rs ' + (product.price * quantity);
    boxDiv.appendChild(h4);

    cartContainer.appendChild(boxDiv);
}

// ------------------- TOTAL AMOUNT -------------------

function updateTotal(total) {
    const totalContainer = document.getElementById('totalAmount');
    totalContainer.innerText = 'Total Amount: Rs ' + total;
}

// ------------------- LOAD CART -------------------

async function loadCart() {
    const ids = getCartIDs();
    const counter = getCartCounter();
    const cartContainer = document.getElementById('cartContainer');

    cartContainer.innerHTML = ""; // clear old items
    let total = 0;

    if (ids.length === 0) {
        cartContainer.innerHTML = "<h2>Your cart is empty!</h2>";
        updateTotal(0);
        return;
    }

    // Count quantity of each unique product
    const quantityMap = {};
    ids.forEach(id => {
        quantityMap[id] = (quantityMap[id] || 0) + 1;
    });

    for (let id in quantityMap) {
        try {
            const res = await fetch(`${API_BASE_URL}/products/${id}`);
            const product = await res.json();

            dynamicCartSection(product, quantityMap[id]);
            total += product.price * quantityMap[id];

        } catch (err) {
            console.log("Error fetching product", id, err);
        }
    }

    updateTotal(total);
}

loadCart();

// ------------------- PLACE ORDER BUTTON -------------------

document.getElementById('placeOrderBtn')?.addEventListener('click', () => {
    document.cookie = "orderId=,counter=0"; // reset cart
    window.location.href = "/orderPlaced.html";
});
