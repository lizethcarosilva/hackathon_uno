(() => {
    "use strict";

    const IMG = "../assets/images/";

    // Lista de productos que se muestran en el carrusel.
    // Si promo es null, esa tarjeta no muestra el sticker de descuento.
    // Si featured es true, el carrusel abre mostrando ese producto primero.
    const PRODUCTS = [
        {
            id: "sakura-roll",
            name: "Sakura Roll",
            desc: "Roll de salmón fresco, aguacate y queso crema.",
            price: 28900,
            image: IMG + "sakura_roll.png",
            categories: ["sushi", "recomendados"],
            rating: 5,
            tag: "Más popular",
            promo: { label: "2x1", tone: "blue" },
        },
        {
            id: "ramen-kitsune",
            name: "Ramen Kitsune",
            desc: "Caldo tonkotsu con cerdo, huevo marinado y fideos artesanales.",
            price: 34500,
            image: IMG + "ramen_kitsune.png",
            categories: ["ramen", "recomendados"],
            rating: 5,
            tag: "Más popular",
            promo: { label: "60% OFF", tone: "navy" },
            featured: true,
        },
        {
            id: "onigiri-neko",
            name: "Onigiri Neko",
            desc: "Triángulo de arroz relleno de atún picante y alga nori.",
            price: 12900,
            image: IMG + "onigiri_neko.jpg",
            categories: ["entradas"],
            rating: 4,
            tag: null,
            promo: null,
        },
        {
            id: "tempura-mori",
            name: "Tempura Mori",
            desc: "Camarones y vegetales rebozados con salsa tentsuyu.",
            price: 22900,
            image: IMG + "tempura_mori.png",
            categories: ["entradas", "recomendados"],
            rating: 4.5,
            tag: null,
            promo: { label: "30% OFF", tone: "orange" },
        },
        {
            id: "curry-samurai",
            name: "Curry Samurai",
            desc: "Arroz japonés con curry suave y pollo crujiente.",
            price: 31900,
            image: IMG + "curry_samurai.jpg",
            categories: ["ramen"],
            rating: 4,
            tag: null,
            promo: null,
        },
        {
            id: "gyoza-dragon",
            name: "Gyoza Dragon",
            desc: "Seis empanadillas japonesas rellenas de cerdo y vegetales.",
            price: 18900,
            image: IMG + "gyoza_dragon.jpg",
            categories: ["entradas", "recomendados"],
            rating: 4.5,
            tag: null,
            promo: { label: "2x1", tone: "blue" },
        },
        {
            id: "bento-akatsuki",
            name: "Bento Akatsuki",
            desc: "Caja con sushi, pollo teriyaki, arroz y ensalada.",
            price: 39900,
            image: IMG + "bento_akatsuki.jpg",
            categories: ["sushi", "recomendados"],
            rating: 5,
            tag: "Más popular",
            promo: { label: "20% OFF", tone: "orange" },
        },
        {
            id: "yakitori-flame",
            name: "Yakitori Flame",
            desc: "Brochetas de pollo glaseadas con salsa teriyaki.",
            price: 19500,
            image: IMG + "yakitori_flame.jpg",
            categories: ["entradas"],
            rating: 4,
            tag: null,
            promo: null,
        },
        {
            id: "dango-kawaii",
            name: "Dango Kawaii",
            desc: "Brochetas de mochis tradicionales con salsa dulce.",
            price: 11900,
            image: IMG + "dango_kawaii.jpg",
            categories: ["postres"],
            rating: 4.5,
            tag: null,
            promo: null,
        },
        {
            id: "matcha-dream",
            name: "Matcha Dream",
            desc: "Cheesecake de té matcha con crema y frutos rojos.",
            price: 16900,
            image: IMG + "matcha_dream.jpg",
            categories: ["postres", "recomendados"],
            rating: 5,
            tag: null,
            promo: { label: "15% OFF", tone: "red" },
        },
        {
            id: "bubble-tea-sakura",
            name: "Bubble Tea Sakura",
            desc: "Té con perlas de tapioca y fresa.",
            price: 15900,
            image: IMG + "bubble_tea_sakura.jpg",
            categories: ["bebidas"],
            rating: 4.5,
            tag: null,
            promo: { label: "2x1", tone: "blue" },
        },
        {
            id: "ramune-original",
            name: "Ramune Original",
            desc: "Gaseosa japonesa tradicional.",
            price: 9900,
            image: IMG + "ramune_original.jpg",
            categories: ["bebidas"],
            rating: 4,
            tag: null,
            promo: null,
        },
        {
            id: "te-verde-matcha",
            name: "Té Verde Matcha Frío",
            desc: "Refrescante y ligeramente dulce.",
            price: 10900,
            image: IMG + "te_verde_matcha_frio.jpg",
            categories: ["bebidas"],
            rating: 4.5,
            tag: null,
            promo: null,
        },
        {
            id: "sushi-premium",
            name: "Sushi Premium",
            desc: "Selección de nigiri y rolls frescos con salmón, atún y aguacate.",
            price: 28900,
            image: IMG + "sushi_premiun.jpg",
            categories: ["sushi", "recomendados"],
            rating: 5,
            tag: "Más popular",
            promo: { label: "2x1", tone: "blue" },
        },
        {
            id: "udon-tempura",
            name: "Udon Tempura",
            desc: "Fideos gruesos en caldo dashi con tempura crujiente y cebollín.",
            price: 28900,
            image: IMG + "udon_tempura.jpg",
            categories: ["ramen", "recomendados"],
            rating: 4.5,
            tag: "Más popular",
            promo: null,
        },
        {
            id: "ramen-tonkotsu",
            name: "Ramen Tonkotsu",
            desc: "Caldo cremoso de cerdo, panceta, huevo marinado, narutomaki y bambú.",
            price: 28900,
            image: IMG + "ramen_tonkotsu.jpg",
            categories: ["ramen", "recomendados"],
            rating: 5,
            tag: "Más popular",
            promo: { label: "60% OFF", tone: "navy" },
        },
        {
            id: "bowl-salmon",
            name: "Bowl de Salmón",
            desc: "Arroz, salmón fresco, edamame, aguacate y salsa teriyaki.",
            price: 28900,
            image: IMG + "bowl_salmon.png",
            categories: ["sushi", "recomendados"],
            rating: 4.5,
            tag: "Más popular",
            promo: { label: "30% OFF", tone: "orange" },
        },
        {
            id: "mochi-fresa",
            name: "Mochi de Fresa",
            desc: "Masa suave rellena de helado de fresa, fresca y cremosa.",
            price: 28900,
            image: IMG + "moshi_fresa.png",
            categories: ["postres", "recomendados"],
            rating: 5,
            tag: "Más popular",
            promo: null,
        },
    ];

    const carousel = document.querySelector(".catalog-carousel");
    const track = document.getElementById("catalogTrack");
    const viewport = document.getElementById("catalogViewport");
    const dotsWrap = document.getElementById("catalogDots");
    const emptyMsg = document.getElementById("catalogEmpty");
    const prevBtn = document.getElementById("catalogPrev");
    const nextBtn = document.getElementById("catalogNext");
    const categoryButtons = document.querySelectorAll(".catalog-cat");

    if (!track || !viewport || !dotsWrap) return;

    const numberFormat = new Intl.NumberFormat("es-CO");
    const formatPrice = (value) => `$ ${numberFormat.format(value)}`;

    // Crea las 5 estrellas de la calificación. Si el rating tiene .5
    // (ejemplo 4.5) dibuja media estrella en vez de una llena.
    const starsHTML = (rating) =>
        Array.from({ length: 5 }, (_, i) => {
            const diff = rating - i;
            const icon = diff >= 1 ? "bi-star-fill" : diff >= 0.5 ? "bi-star-half" : "bi-star";
            return `<i class="bi ${icon}"></i>`;
        }).join("");

    // Imagen del producto
    const mediaHTML = (product) => `
        <img src="${product.image}" alt="${product.name}"
             class="product-card__img w-100 h-100 object-fit-cover">`;

    // Arma el HTML de una tarjeta con los datos del producto.
    // "index" es la posición del producto en PRODUCTS, y coincide con la
    // posición del mismo producto en JS/products.js: por eso el botón del
    // carrito lo guarda en data-cart-index para poder llamar addToCart(index).
    const cardHTML = (product, index) => `
        <article class="card product-card border-0 shadow-sm"
                 data-category="${product.categories.join(" ")}"
                 data-id="${product.id}" tabindex="0">
            ${product.promo
            ? `<span class="product-card__promo product-card__promo--${product.promo.tone}"
                        aria-label="Promoción ${product.promo.label}">${product.promo.label}</span>`
            : ""}
            <div class="product-card__media position-relative rounded-3 overflow-hidden mb-3">
                ${product.tag
            ? `<span class="badge badge-pill badge-pill--popular position-absolute top-0 start-0 m-2">${product.tag}</span>`
            : ""}
                ${mediaHTML(product)}
            </div>
            <div class="card-body product-card__body d-flex flex-column p-0 pt-1">
                <h2 class="product-card__title card-title mb-1">${product.name}</h2>
                <p class="product-card__desc card-text mb-2">${product.desc}</p>
                <div class="product-card__stars d-flex gap-1 mb-2"
                     aria-label="${product.rating} de 5 estrellas">${starsHTML(product.rating)}</div>
                <div class="product-card__footer d-flex align-items-center justify-content-between mt-auto">
                    <span class="product-card__price fw-bold">${formatPrice(product.price)}</span>
                    <button class="btn product-card__cart rounded-circle d-grid place-items-center" type="button"
                            data-cart-index="${index}" aria-label="Agregar ${product.name} al carrito">
                        <i class="bi bi-cart3"></i>
                    </button>
                </div>
            </div>
        </article>`;

    let visibleCards = [];
    let currentIndex = 0;

    // Si una imagen no carga, la escondemos y se ve el fondo de color de la tarjeta
    const setupImageFallback = () => {
        track.querySelectorAll(".product-card__img").forEach((img) => {
            img.addEventListener("error", () => {
                img.style.display = "none";
            });
        });
    };

    // Calcula cuánto debe medir cada tarjeta según cuántas caben en la pantalla (--cards)
    const setCardWidth = () => {
        if (!carousel) return;

        const styles = getComputedStyle(carousel);
        const cards = parseFloat(styles.getPropertyValue("--cards")) || 4;
        const gap = parseFloat(styles.getPropertyValue("--card-gap")) || 20;
        const width = (viewport.clientWidth - (cards - 1) * gap) / cards;

        carousel.style.setProperty("--card-w", `${Math.max(width, 180)}px`);
    };

    // La tarjeta del centro se agranda con CSS (scale), pero eso no le da más
    // espacio en la página. Por eso medimos su alto real y se lo pasamos al
    // viewport como min-height, así nunca queda cortada arriba o abajo.
    const setViewportHeight = () => {
        if (!carousel) return;

        const centerCard = visibleCards[currentIndex];
        if (!centerCard) return;

        const scale = parseFloat(getComputedStyle(carousel).getPropertyValue("--card-scale")) || 1;
        const breathingRoom = 24; // un poco de aire extra
        viewport.style.minHeight = `${centerCard.offsetHeight * scale + breathingRoom}px`;
    };

    // Mueve el carrusel para que la tarjeta seleccionada quede en el centro
    const layout = (animate = true) => {
        setCardWidth();
        setViewportHeight();

        const card = visibleCards[currentIndex];
        track.style.transition = animate ? "" : "none";

        if (!card) {
            track.style.transform = "translate3d(0, 0, 0)";
            return;
        }

        const offset = card.offsetLeft + card.offsetWidth / 2 - viewport.clientWidth / 2;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;

        if (!animate) {
            void track.offsetWidth;
            track.style.transition = "";
        }
    };

    // Selecciona una tarjeta: la marca como centrada y mueve el carrusel hacia ella
    const select = (index, animate = true) => {
        if (!visibleCards.length) return;

        currentIndex = Math.max(0, Math.min(index, visibleCards.length - 1));

        visibleCards.forEach((card, i) => card.classList.toggle("is-center", i === currentIndex));
        dotsWrap.querySelectorAll(".catalog-dot").forEach((dot, i) => {
            dot.classList.toggle("is-active", i === currentIndex);
            dot.setAttribute("aria-current", i === currentIndex ? "true" : "false");
        });

        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex === visibleCards.length - 1;

        layout(animate);
    };

    // Crea un punto de navegación por cada tarjeta visible
    const buildDots = () => {
        dotsWrap.innerHTML = "";

        visibleCards.forEach((card, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "catalog-dot";
            dot.setAttribute("aria-label", `Ir a ${card.querySelector(".product-card__title").textContent}`);
            dot.addEventListener("click", () => select(index));
            dotsWrap.appendChild(dot);
        });
    };

    // Filtra las tarjetas por categoría y arranca de nuevo el carrusel
    const refresh = (category = "recomendados", animate = true) => {
        const cards = [...track.querySelectorAll(".product-card")];

        // Muestra solo las tarjetas que son de la categoría elegida
        cards.forEach((card) => {
            const categories = (card.dataset.category || "").split(/\s+/);
            card.classList.toggle("is-hidden", !categories.includes(category));
        });

        visibleCards = cards.filter((card) => !card.classList.contains("is-hidden"));
        if (emptyMsg) emptyMsg.classList.toggle("d-none", visibleCards.length > 0);

        buildDots();

        // Si el producto destacado está en esta categoría, empieza en él
        const featured = PRODUCTS.find((p) => p.featured);
        const start = featured ? visibleCards.findIndex((c) => c.dataset.id === featured.id) : -1;
        select(start >= 0 ? start : Math.floor(visibleCards.length / 2), animate);
    };

    // Dibujamos todas las tarjetas en la página
    track.innerHTML = PRODUCTS.map((product, index) => cardHTML(product, index)).join("");
    setupImageFallback();

    // dragged sirve para saber si el usuario estaba arrastrando la tarjeta,
    // así no se abre la tarjeta por accidente al soltar el arrastre
    let dragged = false;

    track.addEventListener("click", (event) => {
        // Botón del carrito: agrega el producto y no selecciona la tarjeta
        const cartBtn = event.target.closest(".product-card__cart");
        if (cartBtn) {
            const cartIndex = Number(cartBtn.dataset.cartIndex);
            if (typeof window.addToCart === "function") window.addToCart(cartIndex);
            return;
        }

        if (dragged) {
            dragged = false;
            return;
        }

        const card = event.target.closest(".product-card");
        if (!card) return;

        const index = visibleCards.indexOf(card);
        if (index >= 0 && index !== currentIndex) select(index);
    });

    track.addEventListener("keydown", (event) => {
        // Si el foco está en el botón del carrito, lo dejamos actuar solo
        // (Enter/Espacio ya disparan su click de forma nativa)
        if (event.target.closest(".product-card__cart")) return;

        const card = event.target.closest(".product-card");
        if (!card || (event.key !== "Enter" && event.key !== " ")) return;

        event.preventDefault();
        const index = visibleCards.indexOf(card);
        if (index >= 0) select(index);
    });

    viewport.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            select(currentIndex + 1);
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            select(currentIndex - 1);
        }
    });

    if (prevBtn) prevBtn.addEventListener("click", () => select(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => select(currentIndex + 1));

    // Deslizar con el mouse o el dedo para cambiar de tarjeta
    let pointerStartX = null;

    viewport.addEventListener("pointerdown", (event) => {
        pointerStartX = event.clientX;
        dragged = false;
    });

    viewport.addEventListener("pointerup", (event) => {
        if (pointerStartX === null) return;

        const delta = event.clientX - pointerStartX;
        pointerStartX = null;

        if (Math.abs(delta) > 45) {
            dragged = true;
            select(currentIndex + (delta < 0 ? 1 : -1));
        }
    });

    viewport.addEventListener("pointercancel", () => {
        pointerStartX = null;
    });

    categoryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            categoryButtons.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            refresh(btn.dataset.category);
        });
    });

    window.addEventListener("resize", () => layout(false));
    window.addEventListener("load", () => layout(false));

    const activeCategory = document.querySelector(".catalog-cat.is-active");
    refresh(activeCategory ? activeCategory.dataset.category : "recomendados", false);
})();
