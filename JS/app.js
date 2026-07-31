import { Product, products } from "./products.js"
const imagesPath = "../assets/";
class Item {
    constructor(product, amount) {
        this.product = product;
        this.amount = amount;
        this.total = 0;
        for (let i = 0; i < amount; i++) {
            this.total += product.calculateDiscount();
        }
    }
}
let cartList = [];
const storedCart = JSON.parse(localStorage.getItem("cartList"));
if (storedCart) {
    storedCart.forEach(entry => {
        cartList.push(new Item(products[entry.index], entry.amount));
    });
}

function saveCart() {
    const data = cartList.map(item => ({
        index: products.indexOf(item.product),
        amount: item.amount
    }));
    localStorage.setItem("cartList", JSON.stringify(data));
}

function addToCart(index) {
    let item = new Item(products[index], 1);
    cartList.push(item);
    saveCart();
    renderizeCartList();
    updateCartBadge();
}

// Suma la cantidad de todos los productos del carrito y la muestra
// en el circulito rojo del ícono del carrito de la navbar
function updateCartBadge() {
    const total = cartList.reduce((sum, item) => sum + item.amount, 0);
    document.querySelectorAll(".cart-badge").forEach(badge => {
        badge.textContent = total;
    });
}

function renderizeCartList() {
    // Si la página no tiene la sección del carrito, no hay nada que dibujar
    const container = document.getElementById("cart-items-container");
    if (!container) return;

    container.innerHTML = "";
    cartList.forEach(item => {
        container.innerHTML += `
            <div class="cart-item-card cart-item mb-3" data-price="${item.product.calculateDiscount()}">
                <div class="d-flex align-items-center gap-3">
                    <div class="product-img-wrapper">
                        <img src="${imagesPath}${item.product.imagePath}" alt="${item.product.name}" class="product-img">
                    </div>
                    <div class="flex-grow-1">
                        <h4 class="product-title">${item.product.name}</h4>
                        <p class="product-desc mb-0">${item.product.description}</p>
                    </div>
                    <div class="d-flex align-items-center gap-3">
                        <div class="text-end">
                            <div class="quantity-picker mb-2">
                                <button class="btn-qty btn-minus">–</button>
                                <span class="qty-number">${item.amount}</span>
                                <button class="btn-qty btn-plus">+</button>
                            </div>
                            <div class="product-price item-subtotal">$${item.total.toLocaleString("es-CO")}</div>
                        </div>
                        <button class="btn-delete" title="Eliminar producto">
                            <svg viewBox="0 0 24 24">
                                <path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-6 5v6m4-6v6"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>`;
    });
}

// Muestra lo que ya estaba guardado en el carrito apenas carga la página
renderizeCartList();
updateCartBadge();

// catalog.js es un script normal (no un módulo), así que no puede hacer
// import de este archivo. Por eso addToCart se deja aquí, en window,
// para que el botón del carrito de cada tarjeta lo pueda llamar.
window.addToCart = addToCart;