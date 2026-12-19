
document.addEventListener("DOMContentLoaded", function () {
    const cartItemsContainer = document.getElementById("cart-items");
    const cartEmptyMessage = document.getElementById("cart-empty");
    const cartSummary = document.getElementById("cart-summary");
    const checkoutSection = document.getElementById("checkout");
    const totalQuantityElement = document.getElementById("cart-total-quantity");
    const totalPriceElement = document.getElementById("cart-total");

    const formatPrice = function (price) {
        return Number(price).toLocaleString("fa-IR") + " تومان";
    };

    function renderCart() {
        const cart = getCart();

        cartItemsContainer.replaceChildren();

        let totalQuantity = 0;
        let totalPrice = 0;

        cart.forEach(function (item, index) {
            const quantity = Math.max(1, Number(item.qty) || 1);
            const price = Number(item.price) || 0;

            totalQuantity += quantity;
            totalPrice += price * quantity;

            const article = document.createElement("article");
            article.className = "cart-item";

            const image = document.createElement("img");
            image.src = item.image || "images/book-1.jpg";
            image.alt = "جلد کتاب " + item.name;

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const title = document.createElement("h3");
            title.textContent = item.name;

            const unitPrice = document.createElement("p");
            unitPrice.textContent = "قیمت واحد: " + formatPrice(price);

            const quantityLabel = document.createElement("p");
            quantityLabel.textContent = "تعداد: ";

            const decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.textContent = "−";
            decreaseButton.setAttribute(
                "aria-label",
                "کاهش تعداد " + item.name
            );
            decreaseButton.disabled = quantity <= 1;

            const quantityValue = document.createElement("span");
            quantityValue.textContent = " " + quantity.toLocaleString("fa-IR") + " ";

            const increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.textContent = "+";
            increaseButton.setAttribute(
                "aria-label",
                "افزایش تعداد " + item.name
            );

            quantityLabel.append(
                decreaseButton,
                quantityValue,
                increaseButton
            );

            info.append(title, unitPrice, quantityLabel);

            const subtotal = document.createElement("p");
            subtotal.className = "cart-item-price";

            const subtotalStrong = document.createElement("strong");
            subtotalStrong.textContent = formatPrice(price * quantity);
            subtotal.appendChild(subtotalStrong);

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.textContent = "حذف محصول";
            removeButton.setAttribute(
                "aria-label",
                "حذف " + item.name + " از سبد خرید"
            );

            decreaseButton.addEventListener("click", function () {
                const updatedCart = getCart();

                if (!updatedCart[index]) {
                    return;
                }

                if (updatedCart[index].qty > 1) {
                    updatedCart[index].qty -= 1;
                    saveCart(updatedCart);
                    renderCart();
                }
            });

            increaseButton.addEventListener("click", function () {
                const updatedCart = getCart();

                if (!updatedCart[index]) {
                    return;
                }

                updatedCart[index].qty =
                    (Number(updatedCart[index].qty) || 1) + 1;

                saveCart(updatedCart);
                renderCart();
            });

            removeButton.addEventListener("click", function () {
                const updatedCart = getCart();
                updatedCart.splice(index, 1);
                saveCart(updatedCart);
                renderCart();
            });

            article.append(image, info, subtotal, removeButton);
            cartItemsContainer.appendChild(article);
        });

        const isEmpty = cart.length === 0;

        cartEmptyMessage.hidden = !isEmpty;
        cartSummary.hidden = isEmpty;
        checkoutSection.hidden = isEmpty;

        totalQuantityElement.textContent =
            totalQuantity.toLocaleString("fa-IR");

        totalPriceElement.textContent = formatPrice(totalPrice);
    }

    renderCart();
});
