
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function getOrders() {
    return JSON.parse(localStorage.getItem("orders")) || [];
}

function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll("#cart-count");
    const cart = getCart();

    const totalQuantity = cart.reduce(function (total, item) {
        return total + Number(item.qty || 0);
    }, 0);

    cartCountElements.forEach(function (element) {
        element.textContent = totalQuantity;
    });
}

document.addEventListener("DOMContentLoaded", updateCartCount);
