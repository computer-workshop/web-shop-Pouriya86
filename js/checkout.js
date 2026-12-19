
document.addEventListener("DOMContentLoaded", function () {
    const checkoutSection = document.getElementById("checkout");

    if (!checkoutSection) return;

    const checkoutForm = checkoutSection.querySelector("form");

    if (!checkoutForm) return;

    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const address = document.getElementById("customer-address").value.trim();
        const paymentMethod = document.getElementById("payment-method").value;

        if (!name || !phone || !address || !paymentMethod) {
            alert("لطفاً تمام اطلاعات موردنیاز را وارد کنید.");
            return;
        }

        const cart = getCart();

        if (cart.length === 0) {
            alert("سبد خرید شما خالی است.");
            return;
        }

        const items = cart.map(function (item) {
            return {
                id: item.id,
                name: item.name,
                price: Number(item.price) || 0,
                image: item.image || "images/book-1.jpg",
                qty: Math.max(1, Number(item.qty) || 1)
            };
        });

        const totalQuantity = items.reduce(function (total, item) {
            return total + item.qty;
        }, 0);

        const totalPrice = items.reduce(function (total, item) {
            return total + item.price * item.qty;
        }, 0);

        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            customer: {
                name: name,
                phone: phone,
                address: address
            },
            paymentMethod: paymentMethod,
            items: items,
            totalQuantity: totalQuantity,
            totalPrice: totalPrice,
            status: "در انتظار تأیید",
            paymentStatus: "پرداخت واقعی انجام نشده است"
        };

        const orders = getOrders();
        orders.push(order);

        saveOrders(orders);
        localStorage.setItem("lastOrder", JSON.stringify(order));

        saveCart([]);

        window.location.href = "success.html";
    });
});
