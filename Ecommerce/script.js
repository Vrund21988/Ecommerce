
// ========================================
// VRUND - PRODUCT DATA
// Original product data preserved
// ========================================

const products = [
    {
        name: "Wireless Headphones",
        category: "Electronics",
        price: "₹2,499",
        image: "photo-1505740420928-5e560c06d30e",
        description: "Enjoy clear sound and comfortable listening."
    },
    {
        name: "Smart Watch",
        category: "Electronics",
        price: "₹3,999",
        image: "photo-1523275335684-37898b6baf30",
        description: "A stylish smartwatch for your daily routine."
    },
    {
        name: "Running Shoes",
        category: "Fashion",
        price: "₹2,999",
        image: "photo-1542291026-7eec264c27ff",
        description: "Comfortable shoes for everyday activities."
    },
    {
        name: "Classic Sneakers",
        category: "Fashion",
        price: "₹3,499",
        image: "photo-1525966222134-fcfa99b8ae77",
        description: "Casual footwear for everyday outfits."
    },
    {
        name: "Travel Backpack",
        category: "Accessories",
        price: "₹1,499",
        image: "photo-1553062407-98eeb64c6a62",
        description: "A practical backpack for travel and college."
    },
    {
        name: "Sunglasses",
        category: "Fashion",
        price: "₹999",
        image: "photo-1511499767150-a48a237f0083",
        description: "Modern sunglasses for a stylish look."
    },
    {
        name: "Desk Lamp",
        category: "Study",
        price: "₹899",
        image: "photo-1507473885765-e6ed057f782c",
        description: "A simple lamp for your study desk."
    },
    {
        name: "Gaming Controller",
        category: "Gaming",
        price: "₹2,199",
        image: "photo-1606144042614-b2417e99c4e3",
        description: "A comfortable controller for gaming."
    },
    {
        name: "Coffee Mug",
        category: "Lifestyle",
        price: "₹499",
        image: "photo-1514228742587-6b1558fcca3d",
        description: "A stylish mug for your favourite drink."
    },
    {
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: "₹1,799",
        image: "photo-1608043152269-423dbba4e7e1",
        description: "Portable speaker with powerful sound."
    },
    {
        name: "Leather Wallet",
        category: "Accessories",
        price: "₹799",
        image: "photo-1627123424574-724758594e93",
        description: "A compact wallet for everyday use."
    },
    {
        name: "Digital Camera",
        category: "Electronics",
        price: "₹12,999",
        image: "photo-1516035069371-29a1b244cc32",
        description: "Capture your favourite moments."
    },
    {
        name: "Casual T-Shirt",
        category: "Fashion",
        price: "₹699",
        image: "photo-1521572163474-6864f9cf17ab",
        description: "A comfortable everyday T-shirt."
    },
    {
        name: "Water Bottle",
        category: "Lifestyle",
        price: "₹399",
        image: "photo-1602143407151-7111542de6e8",
        description: "A reusable bottle for daily hydration."
    },
    {
        name: "Laptop",
        category: "Electronics",
        price: "₹49,999",
        image: "photo-1496181133206-80ce9b88a853",
        description: "A laptop for work, study and entertainment."
    },
    {
        name: "Notebook Set",
        category: "Study",
        price: "₹299",
        image: "photo-1531346878377-a5be20888e57",
        description: "Notebooks for your everyday study needs."
    },
    {
        name: "Gaming Headset",
        category: "Gaming",
        price: "₹2,499",
        image: "photo-1599669454699-248893623440",
        description: "Comfortable headset for gaming sessions."
    },
    {
        name: "Handbag",
        category: "Fashion",
        price: "₹1,999",
        image: "photo-1584917865442-de89df76afd3",
        description: "A fashionable bag for everyday use."
    },
    {
        name: "Table Clock",
        category: "Lifestyle",
        price: "₹599",
        image: "photo-1508057198894-247b23fe5ade",
        description: "A simple clock for your desk."
    },
    {
        name: "Wireless Mouse",
        category: "Electronics",
        price: "₹799",
        image: "photo-1527814050087-3793815479db",
        description: "A smooth and comfortable wireless mouse."
    }
];

// ========================================
// ADDITIONAL PRODUCTS
// ========================================

const extraProducts = [
    {
        name: "Premium Backpack",
        category: "Accessories",
        price: "₹1,899",
        image: "photo-1622560480654-d96214fdc887",
        description: "A spacious backpack for daily use."
    },
    {
        name: "Classic Watch",
        category: "Fashion",
        price: "₹2,499",
        image: "photo-1524805444758-089113d48a6d",
        description: "A timeless watch for every occasion."
    },
    {
        name: "Wireless Earbuds",
        category: "Electronics",
        price: "₹1,499",
        image: "photo-1606220945770-b5b6c2c55bf1",
        description: "Compact earbuds for music and calls."
    },
    {
        name: "Sofa Cushion",
        category: "Lifestyle",
        price: "₹599",
        image: "photo-1584100936595-c0654b55a2e2",
        description: "Soft cushions for your living space."
    },
    {
        name: "Study Notebook",
        category: "Study",
        price: "₹199",
        image: "photo-1455390582262-044cdead277a",
        description: "A notebook for notes and ideas."
    },
    {
        name: "Gaming Keyboard",
        category: "Gaming",
        price: "₹2,999",
        image: "photo-1587829741301-dc798b83add3",
        description: "A keyboard designed for gaming."
    },
    {
        name: "Sports Shoes",
        category: "Fashion",
        price: "₹2,199",
        image: "photo-1460353581641-37baddab0fa2",
        description: "Lightweight shoes for active days."
    },
    {
        name: "Desk Organizer",
        category: "Study",
        price: "₹449",
        image: "photo-1494438639946-1ebd1d20bf85",
        description: "Keep your desk neat and organized."
    },
    {
        name: "Travel Bottle",
        category: "Lifestyle",
        price: "₹499",
        image: "photo-1523362628745-0c100150b504",
        description: "A bottle made for everyday travel."
    },
    {
        name: "Phone Case",
        category: "Accessories",
        price: "₹299",
        image: "photo-1601593346740-925612772716",
        description: "A protective case for your phone."
    }
];

// ========================================
// CREATE 103 PRODUCTS
// ========================================

const allProducts = [...products];

while (allProducts.length < 103) {
    const product = extraProducts[
        (allProducts.length - products.length) % extraProducts.length
    ];

    allProducts.push({
        ...product,
        name: product.name + " " + (allProducts.length + 1)
    });
}

// ========================================
// HTML ELEMENTS
// ========================================

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const filters = document.getElementById("filters");

// ========================================
// DISPLAY PRODUCTS
// ========================================

function displayProducts(productList) {
    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (productList.length === 0) {
        productGrid.innerHTML =
            "<p class='no-products'>No products found.</p>";

        if (resultCount) {
            resultCount.textContent = "0 products";
        }

        return;
    }

    productList.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";

        const imageBox = document.createElement("div");
        imageBox.className = "product-image";

        const image = document.createElement("img");

        image.src =
            `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=600&q=80`;

        image.alt = product.name;
        image.loading = "lazy";
        image.decoding = "async";

        imageBox.appendChild(image);

        const info = document.createElement("div");
        info.className = "product-info";

        const category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        const name = document.createElement("h3");
        name.className = "product-name";
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price;

        const viewButton = document.createElement("button");
        viewButton.className = "view-btn";
        viewButton.type = "button";
        viewButton.textContent = "View Details";

        viewButton.addEventListener("click", () => {
            openProductModal(product);
        });

        info.append(category, name, price, viewButton);
        card.append(imageBox, info);

        productGrid.appendChild(card);
    });

    if (resultCount) {
        resultCount.textContent = `${productList.length} products`;
    }
}

// ========================================
// SEARCH PRODUCTS
// ========================================

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchText = this.value.toLowerCase().trim();

        const filteredProducts = allProducts.filter((product) =>
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );

        displayProducts(filteredProducts);
    });
}

// ========================================
// CATEGORY FILTERS
// ========================================

if (filters) {
    filters.addEventListener("click", function (event) {
        const button = event.target.closest("button");

        if (!button) return;

        const category = button.dataset.category;

        if (!category) return;

        filters.querySelectorAll("button").forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        if (searchInput) {
            searchInput.value = "";
        }

        const filteredProducts = category === "All"
            ? allProducts
            : allProducts.filter((product) =>
                product.category === category
            );

        displayProducts(filteredProducts);
    });
}

// ========================================
// PRODUCT DETAILS MODAL
// ========================================

function openProductModal(product) {
    const modal = document.getElementById("modalBackdrop");
    const modalImage = document.getElementById("modalImage");

    if (!modal) return;

    if (modalImage) {
        modalImage.src =
            `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=80`;

        modalImage.alt = product.name;
    }

    document.getElementById("modalCategory").textContent =
        product.category;

    document.getElementById("modalName").textContent =
        product.name;

    document.getElementById("modalDescription").textContent =
        product.description;

    document.getElementById("modalPrice").textContent =
        product.price;

    modal.classList.add("show");
    document.body.style.overflow = "hidden";
}

// ========================================
// CLOSE PRODUCT MODAL
// ========================================

const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");

function closeProductModal() {
    if (modalBackdrop) {
        modalBackdrop.classList.remove("show");
        document.body.style.overflow = "";
    }
}

if (modalClose) {
    modalClose.addEventListener("click", closeProductModal);
}

if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
        if (event.target === modalBackdrop) {
            closeProductModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProductModal();
    }
});

// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("open");

        const isOpen = nav.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        });
    });
}

// ========================================
// INITIALIZE WEBSITE
// ========================================

displayProducts(allProducts);

console.log("VRUND website loaded successfully!");
console.log("Total products:", allProducts.length);
