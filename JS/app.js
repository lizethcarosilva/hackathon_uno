// Este archivo se carga como script normal (sin type="module") para que
// funcione también abriendo el HTML directo desde el explorador de archivos.
// Por eso necesita cargarse DESPUÉS de products.js: usa sus variables
// globales "Product" y "products" directamente, sin import.
(() => {
    "use strict";

    const imagesPath = "../assets/";

    class Item {
        constructor(product, amount) {
            this.product = product;
            this.amount = amount;
            this.recalculate();
        }
        // Vuelve a calcular el total de esta fila (precio con descuento x cantidad)
        recalculate() {
            this.total = this.amount * this.product.calculateDiscount();
        }
    }

    let cartList = [];

    // Carga lo que el usuario ya tenía guardado antes de cerrar la página
    const storedCart = JSON.parse(localStorage.getItem("cartList") || "null");
    if (storedCart) {
        storedCart.forEach(entry => {
            const product = products[entry.index];
            if (product) cartList.push(new Item(product, entry.amount));
        });
    }

    function saveCart() {
        const data = cartList.map(item => ({
            index: products.indexOf(item.product),
            amount: item.amount
        }));
        localStorage.setItem("cartList", JSON.stringify(data));
    }

    // Si el producto ya estaba en el carrito le suma cantidad a esa misma
    // fila, en vez de crear una fila repetida cada vez que le dan click
    function addToCart(index) {
        const product = products[index];
        if (!product) return;

        const existing = cartList.find(item => item.product === product);
        if (existing) {
            existing.amount += 1;
            existing.recalculate();
        } else {
            cartList.push(new Item(product, 1));
        }

        saveCart();
        renderizeCartList();
    }

    // Suma o resta la cantidad de una fila. Si llega a 0, se elimina.
    function changeQuantity(itemIndex, delta) {
        const item = cartList[itemIndex];
        if (!item) return;

        item.amount += delta;
        if (item.amount <= 0) {
            cartList.splice(itemIndex, 1);
        } else {
            item.recalculate();
        }

        saveCart();
        renderizeCartList();
    }

    function removeFromCart(itemIndex) {
        cartList.splice(itemIndex, 1);
        saveCart();
        renderizeCartList();
    }

    // Suma la cantidad de todos los productos del carrito y la muestra
    // en el circulito rojo del ícono del carrito de la navbar
    function updateCartBadge() {
        const total = cartList.reduce((sum, item) => sum + item.amount, 0);
        document.querySelectorAll(".cart-badge").forEach(badge => {
            badge.textContent = total;
        });
    }

    const formatCOP = (value) => `$${Math.round(value).toLocaleString("es-CO")} COP`;

    // Recalcula subtotal, descuento y total según lo que hay en el carrito
    function updateSummary() {
        let subtotal = 0;
        let discount = 0;

        cartList.forEach(item => {
            subtotal += item.product.price * item.amount;
            discount += (item.product.price - item.product.calculateDiscount()) * item.amount;
        });

        const subtotalEl = document.getElementById("summary-subtotal");
        const discountEl = document.getElementById("summary-discount");
        const totalEl = document.getElementById("summary-total");

        if (subtotalEl) subtotalEl.textContent = formatCOP(subtotal);
        if (discountEl) discountEl.textContent = discount > 0 ? `-${formatCOP(discount)}` : formatCOP(0);
        if (totalEl) totalEl.textContent = formatCOP(subtotal - discount);
    }

    function renderizeCartList() {
        updateCartBadge();
        updateSummary();

        // Si la página no tiene la sección del carrito, no hay nada que dibujar
        const container = document.getElementById("cart-items-container");
        if (!container) return;

        if (!cartList.length) {
            container.innerHTML = `<p class="cart-empty-msg text-center mb-0">¡Elige tu pedido...!</p>`;
            return;
        }

        container.innerHTML = cartList.map((item, itemIndex) => `
            <div class="cart-item-card cart-item mb-3" data-item-index="${itemIndex}">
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
                                <button class="btn-qty btn-minus" type="button">–</button>
                                <span class="qty-number">${item.amount}</span>
                                <button class="btn-qty btn-plus" type="button">+</button>
                            </div>
                            <div class="product-price item-subtotal">$${item.total.toLocaleString("es-CO")}</div>
                        </div>
                        <button class="btn-delete" type="button" title="Eliminar producto">
                            <svg viewBox="0 0 24 24">
                                <path d="M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-6 5v6m4-6v6"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>`).join("");
    }

    // El HTML de la lista se vuelve a dibujar completo en cada cambio, así
    // que en vez de enganchar un click por botón, delegamos un solo listener
    // en el contenedor y detectamos con qué botón se hizo click
    const cartContainer = document.getElementById("cart-items-container");
    if (cartContainer) {
        cartContainer.addEventListener("click", (event) => {
            const card = event.target.closest(".cart-item-card");
            if (!card) return;

            const itemIndex = Number(card.dataset.itemIndex);

            if (event.target.closest(".btn-plus")) changeQuantity(itemIndex, 1);
            else if (event.target.closest(".btn-minus")) changeQuantity(itemIndex, -1);
            else if (event.target.closest(".btn-delete")) removeFromCart(itemIndex);
        });
    }

    // Muestra lo que ya estaba guardado en el carrito apenas carga la página
    renderizeCartList();

    // catalog.js también es un script normal (sin type="module"), y como
    // ambos comparten el mismo scope global, dejamos addToCart en window
    // para que el botón del carrito de cada tarjeta lo pueda llamar.
    window.addToCart = addToCart;
})();
