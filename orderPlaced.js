console.clear();

const API_BASE_URL = "http://localhost:8000";

// ------------------- COOKIE RESET -------------------

document.cookie = "orderId=,counter=0";

// ------------------- GET CART DETAILS -------------------

function getCartIDs() {
    if (document.cookie.indexOf("orderId=") === -1) return [];
    const raw = document.cookie.split(",")[0].replace("orderId=", "").trim();
    if (!raw) return [];
    return raw.split(" ");
}

// ------------------- LOAD ORDER DETAILS -------------------

async function loadOrderDetails() {
    const ids = getCartIDs();
    const totalItemsEl = document.getElementById("totalItems");
    const totalAmountEl = document.getElementById("totalAmount");

    if (ids.length === 0) {
        totalItemsEl.innerText = "Total Items: 0";
        totalAmountEl.innerText = "Total Amount: Rs 0";
        return;
    }

    // Count quantity of each unique product
    const quantityMap = {};
    ids.forEach(id => {
        quantityMap[id] = (quantityMap[id] || 0) + 1;
    });

    let totalAmount = 0;
    let totalItems = 0;
    const productsOrdered = [];

    for (let id in quantityMap) {
        try {
            const res = await fetch(`${API_BASE_URL}/products/${id}`);
            const product = await res.json();

            totalAmount += product.price * quantityMap[id];
            totalItems += quantityMap[id];
            productsOrdered.push({ id: product.id, quantity: quantityMap[id], price: product.price });
        } catch (err) {
            console.log("Error fetching product", id, err);
        }
    }

    totalItemsEl.innerText = "Total Items: " + totalItems;
    totalAmountEl.innerText = "Total Amount: Rs " + totalAmount;

    // ------------------- SEND ORDER TO BACKEND -------------------
    try {
        const res = await fetch(`${API_BASE_URL}/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                products: productsOrdered,
                totalItems: totalItems,
                totalAmount: totalAmount,
                timestamp: new Date().toISOString()
            })
        });

        if (res.ok) {
            console.log("Order successfully sent to backend!");
        } else {
            console.log("Failed to send order to backend.");
        }
    } catch (err) {
        console.log("Error sending order:", err);
    }
}

loadOrderDetails();
