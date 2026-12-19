
document.addEventListener("DOMContentLoaded", function () {
    const productCards = document.querySelectorAll(".product-card");
    const searchInput = document.getElementById("product-search");
    const categoryButtons = document.querySelectorAll(
        ".category-filters button"
    );

    let selectedCategory = "all";


    function filterProducts() {
        const searchText = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        productCards.forEach(function (card) {
            const nameElement = card.querySelector("h3");
            const descriptionElement = card.querySelector("p");

            const name = nameElement
                ? nameElement.textContent.toLowerCase()
                : "";

            const description = descriptionElement
                ? descriptionElement.textContent.toLowerCase()
                : "";

            const category = card.dataset.category || "";

            const matchesSearch =
                name.includes(searchText) ||
                description.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            card.hidden = !(matchesSearch && matchesCategory);
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    categoryButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            selectedCategory = button.dataset.category || "all";

            categoryButtons.forEach(function (item) {
                item.classList.remove("active");
                item.removeAttribute("aria-pressed");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            filterProducts();
        });
    });


    const addToCartButtons = document.querySelectorAll(".add-to-cart");

    addToCartButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const productCard = button.closest(".product-card");

            if (!productCard) {
                return;
            }

            const id = productCard.dataset.id;
            const name = productCard.dataset.name;
            const price = Number(productCard.dataset.price);
            const imageElement = productCard.querySelector("img");

            if (!id || !name || !Number.isFinite(price) || price <= 0 || !imageElement) {
                alert("اطلاعات این کتاب کامل نیست. لطفاً کد کارت کتاب را بررسی کن.");
                return;
            }

            const image = imageElement.getAttribute("src");
            const cart = getCart();

            const existingItem = cart.find(function (item) {
                return String(item.id) === String(id);
            });

            if (existingItem) {
                existingItem.qty = Number(existingItem.qty || 0) + 1;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    image: image,
                    qty: 1
                });
            }

            saveCart(cart);

            alert("کتاب «" + name + "» به سبد خرید اضافه شد.");
        });
    });
});
