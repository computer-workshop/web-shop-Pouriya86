
document.addEventListener("DOMContentLoaded", function () {
    const books = [
        {
            id: "1",
            name: "دور دنیا در هشتاد روز",
            price: 200000,
            oldPrice: 250000,
            image: "images/book-1.jpg",
            category: "داستانی و ماجراجویی",
            description: "فیلیاس فاگ، مردی منظم و دقیق، شرط می‌بندد که می‌تواند در هشتاد روز به دور دنیا سفر کند. او به همراه خدمتکارش پاسپارتو سفری پرماجرا را آغاز می‌کند و در طول مسیر با موانع و اتفاقات پیش‌بینی‌نشده‌ای روبه‌رو می‌شود."
        },
        {
            id: "2",
            name: "بیست هزار فرسنگ زیر دریا",
            price: 150000,
            image: "images/book-2.jpg",
            category: "علمی و ماجراجویی",
            description: "پروفسور آروناکس و همراهانش در سفری شگفت‌انگیز با کاپیتان نمو و زیردریایی ناتیلوس، رازهای اعماق اقیانوس را کشف می‌کنند."
        },
        {
            id: "3",
            name: "سفر به مرکز زمین",
            price: 255000,
            image: "images/book-3.jpg",
            category: "علمی و ماجراجویی",
            description: "پروفسور لیدنبروک به همراه همراهانش سفری خطرناک را به اعماق زمین آغاز می‌کند و با پدیده‌های ناشناخته روبه‌رو می‌شود."
        },
        {
            id: "4",
            name: "جزیره اسرارآمیز",
            price: 320000,
            image: "images/book-4.jpg",
            category: "داستانی و ماجراجویی",
            description: "گروهی از افراد پس از فرار با بالن در جزیره‌ای ناشناخته گرفتار می‌شوند و با دانش، همکاری و شجاعت برای بقا تلاش می‌کنند."
        },
        {
            id: "5",
            name: "از زمین تا ماه",
            price: 320000,
            image: "images/book-5.jpg",
            category: "علمی و تخیلی",
            description: "گروهی از ماجراجویان تصمیم می‌گیرند با ساخت پرتابه‌ای عظیم، سفری بی‌سابقه به ماه را تجربه کنند."
        },
        {
            id: "6",
            name: "پنج هفته در بالن",
            price: 280000,
            image: "images/book-6.jpg",
            category: "داستانی و ماجراجویی",
            description: "دکتر فرگوسن و همراهانش با بالن بر فراز آفریقا سفر می‌کنند و در مسیر خود با خطرها و ماجراهای فراوانی روبه‌رو می‌شوند."
        },
        {
            id: "7",
            name: "میشل استروگف",
            price: 240000,
            image: "images/book-7.jpg",
            category: "تاریخی و ماجراجویی",
            description: "میشل استروگف مأموریتی دشوار در پیش دارد و باید پیامی مهم را در مسیری پرخطر به مقصد برساند."
        },
        {
            id: "8",
            name: "فرزندان کاپیتان گرانت",
            price: 350000,
            image: "images/book-8.jpg",
            category: "داستانی و ماجراجویی",
            description: "فرزندان کاپیتان گرانت برای یافتن پدر گمشده‌شان سفری طولانی را آغاز می‌کنند و در راه با ماجراهای گوناگون روبه‌رو می‌شوند."
        }
    ];

    const formatPrice = function (price) {
        return Number(price).toLocaleString("fa-IR") + " تومان";
    };

    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("id");
    const book = books.find(function (item) {
        return item.id === bookId;
    });

    const content = document.getElementById("product-content");
    const error = document.getElementById("product-error");

    if (!book) {
        content.hidden = true;
        error.hidden = false;
        document.title = "کتاب پیدا نشد | BookShop";
        return;
    }

    document.title = book.name + " | BookShop";

    document.getElementById("breadcrumb-title").textContent = book.name;

    const image = document.getElementById("detail-image");
    image.src = book.image;
    image.alt = "جلد کتاب " + book.name + " نوشته ژول ورن";

    document.getElementById("detail-title").textContent = book.name;
    document.getElementById("detail-author").textContent = "نویسنده: ژول ورن";
    document.getElementById("detail-description").textContent = book.description;
    document.getElementById("detail-price").textContent = formatPrice(book.price);

    document.getElementById("spec-title").textContent = book.name;
    document.getElementById("spec-author").textContent = "ژول ورن";
    document.getElementById("spec-category").textContent = book.category;

    if (book.oldPrice && book.oldPrice > book.price) {
        document.getElementById("old-price-row").hidden = false;
        document.getElementById("detail-old-price").textContent =
            formatPrice(book.oldPrice);
    }

    document.getElementById("add-product-to-cart").addEventListener("click", function () {
        const cart = getCart();

        const existingItem = cart.find(function (item) {
            return String(item.id) === book.id;
        });

        if (existingItem) {
            existingItem.qty = (Number(existingItem.qty) || 0) + 1;
        } else {
            cart.push({
                id: book.id,
                name: book.name,
                price: book.price,
                image: book.image,
                qty: 1
            });
        }

        saveCart(cart);

        document.getElementById("add-cart-message").textContent =
            "کتاب «" + book.name + "» به سبد خرید اضافه شد.";
    });

    const relatedContainer = document.getElementById("related-products-list");

    books
        .filter(function (item) {
            return item.id !== book.id;
        })
        .slice(0, 3)
        .forEach(function (item) {
            const article = document.createElement("article");
            article.className = "related-product-card";

            const link = document.createElement("a");
            link.href = "product.html?id=" + item.id;

            const relatedImage = document.createElement("img");
            relatedImage.src = item.image;
            relatedImage.alt = "جلد کتاب " + item.name;

            const heading = document.createElement("h3");
            heading.textContent = item.name;

            const price = document.createElement("p");
            price.textContent = formatPrice(item.price);

            link.append(relatedImage, heading);
            article.append(link, price);
            relatedContainer.appendChild(article);
        });
});
