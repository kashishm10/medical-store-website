alert("javascript connected")
// ==========================================
// GALAXY MEDICAL
// COMPLETE FRONT-END SCRIPT
// ==========================================



// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle =
    document.querySelector(".menu-toggle");

const navigation =
    document.querySelector(".primary-nav");


if (menuToggle && navigation) {

    menuToggle.addEventListener(
        "click",
        () => {

            navigation.classList.toggle(
                "active"
            );

            const isOpen =
                navigation.classList.contains(
                    "active"
                );

            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );

}



// ==========================================
// PRODUCT DATA
// ==========================================

const products = [

    {
        id: 1,

        name:
            "Digital Thermometer",

        category:
            "Medical Devices",

        price:
            349,

        icon:
            "🌡",

        description:
            "A simple digital thermometer for everyday temperature monitoring."
    },


    {
        id: 2,

        name:
            "First Aid Kit",

        category:
            "First Aid",

        price:
            599,

        icon:
            "+",

        description:
            "A practical home first-aid kit containing common care essentials."
    },


    {
        id: 3,

        name:
            "Hand Sanitizer",

        category:
            "Personal Care",

        price:
            149,

        icon:
            "✦",

        description:
            "Convenient hand hygiene product for everyday use."
    },


    {
        id: 4,

        name:
            "Digital BP Monitor",

        category:
            "Medical Devices",

        price:
            1899,

        icon:
            "♥",

        description:
            "A digital blood-pressure monitoring device for home use."
    },


    {
        id: 5,

        name:
            "Bandage Pack",

        category:
            "First Aid",

        price:
            129,

        icon:
            "+",

        description:
            "Assorted everyday bandages for basic first-aid needs."
    },


    {
        id: 6,

        name:
            "Face Mask Pack",

        category:
            "Healthcare",

        price:
            199,

        icon:
            "◉",

        description:
            "A convenient pack of disposable face masks."
    },


    {
        id: 7,

        name:
            "Hot Water Bag",

        category:
            "Healthcare",

        price:
            299,

        icon:
            "♨",

        description:
            "Reusable hot-water bag designed for everyday comfort."
    },


    {
        id: 8,

        name:
            "Pulse Oximeter",

        category:
            "Medical Devices",

        price:
            899,

        icon:
            "♡",

        description:
            "Compact fingertip pulse-oximeter demo product."
    }

];



// ==========================================
// DOM ELEMENTS
// ==========================================

const productsGrid =
    document.querySelector(
        "#productsGrid"
    );


const searchInput =
    document.querySelector(
        "#searchInput"
    );


const searchButton =
    document.querySelector(
        "#searchButton"
    );


const cartCountElement =
    document.querySelector(
        "#cartCount"
    );



// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {

    if (!productsGrid) {
        return;
    }


    productsGrid.innerHTML = "";


    if (productList.length === 0) {

        productsGrid.innerHTML = `

            <div class="empty-cart">

                No products matched
                your search.

            </div>

        `;

        return;
    }


    productList.forEach(
        (product) => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "product-card";


            card.innerHTML = `

                <div class="product-image">

                    ${product.icon}

                </div>


                <div class="product-info">

                    <p class="product-category">

                        ${product.category}

                    </p>


                    <h3>

                        ${product.name}

                    </h3>


                    <p class="product-price">

                        ₹${product.price.toLocaleString(
                            "en-IN"
                        )}

                    </p>


                    <div class="product-actions">

                        <button
                            type="button"
                            class="details-button"
                            data-product-id="${product.id}"
                        >

                            Details

                        </button>


                        <button
                            type="button"
                            class="add-cart-button"
                            data-product-id="${product.id}"
                        >

                            Add to Cart

                        </button>

                    </div>

                </div>

            `;


            productsGrid.appendChild(
                card
            );

        }
    );

}


displayProducts(products);



// ==========================================
// SEARCH
// ==========================================

function searchProducts() {

    if (!searchInput) {
        return;
    }


    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();


    const results =
        products.filter(
            (product) => {

                return (

                    product.name
                        .toLowerCase()
                        .includes(
                            searchTerm
                        )

                    ||

                    product.category
                        .toLowerCase()
                        .includes(
                            searchTerm
                        )

                );

            }
        );


    displayProducts(results);


    const productsSection =
        document.querySelector(
            "#products"
        );


    if (productsSection) {

        productsSection.scrollIntoView({
            behavior:
                "smooth"
        });

    }

}


if (searchButton) {

    searchButton.addEventListener(
        "click",
        searchProducts
    );

}


if (searchInput) {

    searchInput.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Enter"
            ) {

                searchProducts();

            }

        }
    );

}



// ==========================================
// CART STORAGE
// ==========================================

let cart =
    JSON.parse(
        localStorage.getItem(
            "galaxyMedicalCart"
        )
    ) || [];


function saveCart() {

    localStorage.setItem(
        "galaxyMedicalCart",
        JSON.stringify(cart)
    );

}


function cartItemCount() {

    return cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

}



// ==========================================
// CART ELEMENTS
// ==========================================

const cartDrawer =
    document.querySelector(
        "#cartDrawer"
    );


const openCart =
    document.querySelector(
        "#openCart"
    );


const closeCart =
    document.querySelector(
        "#closeCart"
    );


const cartOverlay =
    document.querySelector(
        "#cartOverlay"
    );


const cartItems =
    document.querySelector(
        "#cartItems"
    );


const cartSubtotal =
    document.querySelector(
        "#cartSubtotal"
    );



// ==========================================
// OPEN / CLOSE CART
// ==========================================

function openCartDrawer() {

    if (!cartDrawer) {
        return;
    }


    cartDrawer.classList.add(
        "open"
    );


    document.body.style.overflow =
        "hidden";

}


function closeCartDrawer() {

    if (!cartDrawer) {
        return;
    }


    cartDrawer.classList.remove(
        "open"
    );


    document.body.style.overflow =
        "";

}


if (openCart) {

    openCart.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            openCartDrawer();

        }
    );

}


if (closeCart) {

    closeCart.addEventListener(
        "click",
        closeCartDrawer
    );

}


if (cartOverlay) {

    cartOverlay.addEventListener(
        "click",
        closeCartDrawer
    );

}



// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {

    if (cartCountElement) {

        cartCountElement.textContent =
            cartItemCount();

    }


    if (!cartItems) {
        return;
    }


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h3>Your cart is empty</h3>

                <p>
                    Add some healthcare
                    products to get started.
                </p>

            </div>

        `;


        if (cartSubtotal) {

            cartSubtotal.textContent =
                "₹0";

        }


        saveCart();

        return;
    }


    cartItems.innerHTML = "";


    let subtotal = 0;


    cart.forEach(
        (item) => {

            const product =
                products.find(
                    (product) =>
                        product.id ===
                        item.id
                );


            if (!product) {
                return;
            }


            subtotal +=
                product.price *
                item.quantity;


            const cartItem =
                document.createElement(
                    "div"
                );


            cartItem.className =
                "cart-item";


            cartItem.innerHTML = `

                <div class="cart-item-icon">

                    ${product.icon}

                </div>


                <div>

                    <h4>
                        ${product.name}
                    </h4>


                    <div class="cart-item-price">

                        ₹${product.price.toLocaleString(
                            "en-IN"
                        )}

                    </div>


                    <div class="cart-quantity">

                        <button
                            class="quantity-button"
                            data-action="decrease"
                            data-id="${product.id}"
                        >
                            −
                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            class="quantity-button"
                            data-action="increase"
                            data-id="${product.id}"
                        >
                            +
                        </button>

                    </div>

                </div>


                <button
                    class="remove-item"
                    data-action="remove"
                    data-id="${product.id}"
                >

                    Remove

                </button>

            `;


            cartItems.appendChild(
                cartItem
            );

        }
    );


    if (cartSubtotal) {

        cartSubtotal.textContent =
            `₹${subtotal.toLocaleString(
                "en-IN"
            )}`;

    }


    saveCart();

}


updateCart();



// ==========================================
// ADD TO CART
// ==========================================

function addToCart(productId) {

    const existing =
        cart.find(
            (item) =>
                item.id === productId
        );


    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            id:
                productId,

            quantity:
                1

        });

    }


    updateCart();


    const product =
        products.find(
            (item) =>
                item.id === productId
        );


    showToast(
        `${product.name} added to cart`
    );

}



// ==========================================
// PRODUCT GRID CLICKS
// ==========================================

if (productsGrid) {

    productsGrid.addEventListener(
        "click",
        (event) => {

            const addButton =
                event.target.closest(
                    ".add-cart-button"
                );


            const detailsButton =
                event.target.closest(
                    ".details-button"
                );


            if (addButton) {

                addToCart(
                    Number(
                        addButton.dataset
                            .productId
                    )
                );

            }


            if (detailsButton) {

                openProductModal(
                    Number(
                        detailsButton.dataset
                            .productId
                    )
                );

            }

        }
    );

}



// ==========================================
// CART QUANTITY CONTROLS
// ==========================================

if (cartItems) {

    cartItems.addEventListener(
        "click",
        (event) => {

            const button =
                event.target.closest(
                    "[data-action]"
                );


            if (!button) {
                return;
            }


            const id =
                Number(
                    button.dataset.id
                );


            const action =
                button.dataset.action;


            const item =
                cart.find(
                    (item) =>
                        item.id === id
                );


            if (!item) {
                return;
            }


            if (
                action ===
                "increase"
            ) {

                item.quantity++;

            }


            if (
                action ===
                "decrease"
            ) {

                item.quantity--;


                if (
                    item.quantity <= 0
                ) {

                    cart =
                        cart.filter(
                            (item) =>
                                item.id !== id
                        );

                }

            }


            if (
                action ===
                "remove"
            ) {

                cart =
                    cart.filter(
                        (item) =>
                            item.id !== id
                    );

            }


            updateCart();

        }
    );

}



// ==========================================
// DEMO CHECKOUT
// ==========================================

const checkoutButton =
    document.querySelector(
        "#checkoutButton"
    );


if (checkoutButton) {

    checkoutButton.addEventListener(
        "click",
        () => {

            if (
                cart.length === 0
            ) {

                showToast(
                    "Your cart is empty."
                );

                return;
            }


            showToast(
                "Demo order placed successfully."
            );


            cart = [];


            updateCart();


            setTimeout(
                closeCartDrawer,
                700
            );

        }
    );

}



// ==========================================
// PRODUCT DETAILS MODAL
// ==========================================

const productModal =
    document.querySelector(
        "#productModal"
    );


const closeProduct =
    document.querySelector(
        "#closeProduct"
    );


const modalProductName =
    document.querySelector(
        "#modalProductName"
    );


const modalProductCategory =
    document.querySelector(
        "#modalProductCategory"
    );


const modalProductPrice =
    document.querySelector(
        "#modalProductPrice"
    );


const modalProductDescription =
    document.querySelector(
        "#modalProductDescription"
    );


const modalProductIcon =
    document.querySelector(
        "#modalProductIcon"
    );


const modalAddCart =
    document.querySelector(
        "#modalAddCart"
    );


let selectedProductId = null;


function openProductModal(id) {

    const product =
        products.find(
            (item) =>
                item.id === id
        );


    if (
        !product ||
        !productModal
    ) {
        return;
    }


    selectedProductId =
        product.id;


    modalProductName.textContent =
        product.name;


    modalProductCategory.textContent =
        product.category;


    modalProductPrice.textContent =
        `₹${product.price.toLocaleString(
            "en-IN"
        )}`;


    modalProductDescription.textContent =
        product.description;


    modalProductIcon.textContent =
        product.icon;


    productModal.classList.add(
        "open"
    );

}


function closeProductModal() {

    if (productModal) {

        productModal.classList.remove(
            "open"
        );

    }

}


if (closeProduct) {

    closeProduct.addEventListener(
        "click",
        closeProductModal
    );

}


if (productModal) {

    productModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                productModal
            ) {

                closeProductModal();

            }

        }
    );

}


if (modalAddCart) {

    modalAddCart.addEventListener(
        "click",
        () => {

            if (
                selectedProductId
                !== null
            ) {

                addToCart(
                    selectedProductId
                );

            }

        }
    );

}



// ==========================================
// LOGIN / SIGNUP DEMO
// ==========================================

const openLogin =
    document.querySelector(
        "#openLogin"
    );


const loginModal =
    document.querySelector(
        "#loginModal"
    );


const closeLogin =
    document.querySelector(
        "#closeLogin"
    );


const authTabs =
    document.querySelectorAll(
        ".auth-tab"
    );


const authForm =
    document.querySelector(
        "#authForm"
    );


const authTitle =
    document.querySelector(
        "#authTitle"
    );


const authSubmit =
    document.querySelector(
        "#authSubmit"
    );


const authName =
    document.querySelector(
        "#authName"
    );


const authEmail =
    document.querySelector(
        "#authEmail"
    );


let authMode =
    "login";


function openLoginModal() {

    if (loginModal) {

        loginModal.classList.add(
            "open"
        );

    }

}


function closeLoginModal() {

    if (loginModal) {

        loginModal.classList.remove(
            "open"
        );

    }

}


if (openLogin) {

    openLogin.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

            openLoginModal();

        }
    );

}


if (closeLogin) {

    closeLogin.addEventListener(
        "click",
        closeLoginModal
    );

}


if (loginModal) {

    loginModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                loginModal
            ) {

                closeLoginModal();

            }

        }
    );

}



// ==========================================
// LOGIN TABS
// ==========================================

authTabs.forEach(
    (tab) => {

        tab.addEventListener(
            "click",
            () => {

                authMode =
                    tab.dataset.mode;


                authTabs.forEach(
                    (item) =>
                        item.classList.remove(
                            "active"
                        )
                );


                tab.classList.add(
                    "active"
                );


                if (loginModal) {

                    loginModal.classList.toggle(
                        "signup-mode",
                        authMode ===
                            "signup"
                    );

                }


                if (
                    authMode ===
                    "signup"
                ) {

                    authTitle.textContent =
                        "Create Account";


                    authSubmit.textContent =
                        "Create Account";

                } else {

                    authTitle.textContent =
                        "Welcome Back";


                    authSubmit.textContent =
                        "Login";

                }

            }
        );

    }
);



// ==========================================
// AUTH SUBMIT
// ==========================================

if (authForm) {

    authForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const email =
                authEmail.value.trim();


            let displayName;


            if (
                authMode ===
                    "signup"

                &&

                authName.value.trim()
            ) {

                displayName =
                    authName.value.trim();

            } else {

                displayName =
                    email
                        .split("@")[0];

            }


            // Password is intentionally
            // NOT stored.

            const user = {

                name:
                    displayName,

                email:
                    email

            };


            localStorage.setItem(
                "galaxyMedicalUser",
                JSON.stringify(user)
            );


            updateAccountButton();


            closeLoginModal();


            authForm.reset();


            showToast(
                `Welcome, ${displayName}!`
            );

        }
    );

}



// ==========================================
// ACCOUNT DISPLAY
// ==========================================

function updateAccountButton() {

    if (!openLogin) {
        return;
    }


    const user =
        JSON.parse(
            localStorage.getItem(
                "galaxyMedicalUser"
            )
        );


    const text =
        openLogin.querySelector(
            "span"
        );


    if (
        user &&
        text
    ) {

        text.textContent =
            user.name;

    }

}


updateAccountButton();



// ==========================================
// PRESCRIPTION DEMO
// ==========================================

const prescriptionButton =
    document.querySelector(
        "#prescriptionButton"
    );


const prescriptionInput =
    document.querySelector(
        "#prescriptionInput"
    );


const uploadMessage =
    document.querySelector(
        "#uploadMessage"
    );


if (
    prescriptionButton &&
    prescriptionInput
) {

    prescriptionButton.addEventListener(
        "click",
        () => {

            prescriptionInput.click();

        }
    );


    prescriptionInput.addEventListener(
        "change",
        () => {

            const file =
                prescriptionInput
                    .files[0];


            if (
                file &&
                uploadMessage
            ) {

                uploadMessage.textContent =
                    `Selected: ${file.name}. Demo only — nothing was uploaded.`;

            }

        }
    );

}



// ==========================================
// CONTACT FORM
// ==========================================

const contactForm =
    document.querySelector(
        "#contactForm"
    );


const formMessage =
    document.querySelector(
        "#formMessage"
    );


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            if (formMessage) {

                formMessage.textContent =
                    "Thank you! Your demo message has been received.";

            }


            contactForm.reset();

        }
    );

}



// ==========================================
// FOOTER YEAR
// ==========================================

const currentYear =
    document.querySelector(
        "#currentYear"
    );


if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}



// ==========================================
// TOAST
// ==========================================

const toast =
    document.querySelector(
        "#toast"
    );


let toastTimer;


function showToast(message) {

    if (!toast) {
        return;
    }


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}



// ==========================================
// ESC KEY CLOSES MODALS
// ==========================================

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key ===
            "Escape"
        ) {

            closeCartDrawer();

            closeLoginModal();

            closeProductModal();

        }

    }
);