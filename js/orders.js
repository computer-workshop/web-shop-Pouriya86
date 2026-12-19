
document.addEventListener("DOMContentLoaded", function () {
    const ordersList = document.getElementById("orders-list");

    if (!ordersList) return;

    const formatPrice = function (price) {
        return Number(price).toLocaleString("fa-IR") + " تومان";
    };

    function createParagraph(label, value) {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + ": ";
        paragraph.append(strong, document.createTextNode(value));

        return paragraph;
    }

    function renderOrders() {
        ordersList.replaceChildren();

        const orders = getOrders().slice().reverse();

        if (orders.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "orders-empty";
            emptyMessage.textContent = "هنوز هیچ سفارشی ثبت نکرده‌اید.";

            const shopLink = document.createElement("a");
            shopLink.href = "products.html";
            shopLink.textContent = "مشاهده کتاب‌ها";

            ordersList.append(emptyMessage, shopLink);
            return;
        }

        orders.forEach(function (order) {
            const article = document.createElement("article");
            article.className = "order-card";

            const title = document.createElement("h3");
            title.textContent =
                "سفارش شماره " + Number(order.id).toLocaleString("fa-IR");

            article.appendChild(title);

            article.appendChild(
                createParagraph(
                    "تاریخ سفارش",
                    new Date(order.date).toLocaleString("fa-IR")
                )
            );

            article.appendChild(
                createParagraph("نام مشتری", order.customer.name)
            );

            article.appendChild(
                createParagraph("شماره تماس", order.customer.phone)
            );

            article.appendChild(
                createParagraph("آدرس", order.customer.address)
            );

            article.appendChild(
                createParagraph("وضعیت سفارش", order.status)
            );

            article.appendChild(
                createParagraph("وضعیت پرداخت", order.paymentStatus)
            );

            const productsHeading = document.createElement("h4");
            productsHeading.textContent = "کتاب‌های سفارش";
            article.appendChild(productsHeading);

            const productsList = document.createElement("ul");

            order.items.forEach(function (item) {
                const listItem = document.createElement("li");
                const quantity = Number(item.qty) || 1;

                const productLink = document.createElement("a");

                if (item.id !== undefined && item.id !== null) {
                    productLink.href =
                        "product.html?id=" + encodeURIComponent(item.id);
                } else {
                    productLink.href = "products.html";
                }

                productLink.textContent = item.name;

                listItem.append(
                    productLink,
                    document.createTextNode(
                        " — تعداد: " +
                        quantity.toLocaleString("fa-IR") +
                        "، مبلغ: " +
                        formatPrice(item.price * quantity)
                    )
                );

                productsList.appendChild(listItem);
            });

            article.appendChild(productsList);

            article.appendChild(
                createParagraph(
                    "تعداد کل کتاب‌ها",
                    Number(order.totalQuantity).toLocaleString("fa-IR")
                )
            );

            article.appendChild(
                createParagraph("مبلغ کل", formatPrice(order.totalPrice))
            );

            ordersList.appendChild(article);
        });
    }

    renderOrders();
});
