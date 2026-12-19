
document.addEventListener("DOMContentLoaded", function () {
    const successSection = document.querySelector(".order-success");

    if (!successSection) return;

    const heading = successSection.querySelector("h2");
    const message = successSection.querySelector("p");
    const details = successSection.querySelector(".order-success-details");

    const formatPrice = function (price) {
        return Number(price).toLocaleString("fa-IR") + " تومان";
    };

    let order;

    try {
        order = JSON.parse(localStorage.getItem("lastOrder"));
    } catch (error) {
        order = null;
    }

    if (!order) {
        heading.textContent = "سفارشی برای نمایش وجود ندارد";
        message.textContent =
            "برای ثبت سفارش، ابتدا کتاب‌های موردنظر خود را به سبد خرید اضافه کنید.";
        details.replaceChildren();
        return;
    }

    heading.textContent = "سفارش شما ثبت شد!";
    message.textContent =
        "از خرید شما سپاسگزاریم. اطلاعات سفارش شما در زیر نمایش داده شده است.";

    details.replaceChildren();

    function addDetail(label, value) {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = label + ": ";
        paragraph.append(strong, document.createTextNode(value));

        details.appendChild(paragraph);
    }

    addDetail("شماره سفارش", String(order.id));
    addDetail(
        "تاریخ سفارش",
        new Date(order.date).toLocaleString("fa-IR")
    );
    addDetail("نام مشتری", order.customer.name);
    addDetail("تعداد کتاب‌ها", order.totalQuantity.toLocaleString("fa-IR"));
    addDetail("وضعیت سفارش", order.status);
    addDetail("وضعیت پرداخت", order.paymentStatus);
    addDetail("مبلغ سفارش", formatPrice(order.totalPrice));
});
