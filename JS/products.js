class Product {
    constructor(name, description, price, discount, imagePath, categoria) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.discount = discount;
        this.imagePath = imagePath;
        this.categoria = categoria;
    }
    calculateDiscount(){
        let discount = this.price - this.price * (this.discount / 100);
        return discount;
    }
}
// imagePath es relativo a "assets/" (ver imagesPath en app.js).
// El orden de esta lista debe coincidir con el orden de PRODUCTS en
// JS/catalog.js: el carrito usa la misma posición (index) para los dos.
const products = [
    new Product("Sakura Roll",
        "Roll de salmón fresco, aguacate y queso crema.",
        28900,
        10,
        "images/sakura_roll.png",
        "Sushi"
    ),
    new Product("Ramen Kitsune",
        "Caldo tonkotsu con cerdo, huevo marinado y fideos artesanales.",
        34500,
        0,
        "images/ramen_kitsune.png",
        "Principal"
    ),
    new Product("Onigiri Neko",
        "Triángulo de arroz relleno de atún picante y alga nori.",
        12900,
        0,
        "images/onigiri_neko.jpg",
        "Entradas"
    ),
    new Product("Tempura Mori",
        "Camarones y vegetales rebozados con salsa tentsuyu.",
        22900,
        0,
        "images/tempura_mori.png",
        "Entradas"
    ),
    new Product("Curry Samurai",
        "Arroz japonés con curry suave y pollo crujiente.",
        31900,
        0,
        "images/curry_samurai.jpg",
        "Principal"
    ),
    new Product("Gyoza Dragon",
        "Seis empanadillas japonesas rellenas de cerdo y vegetales.",
        18900,
        0,
        "images/gyoza_dragon.jpg",
        "Entradas"
    ),
    new Product("Bento Akatsuki",
        "Caja con sushi, pollo teriyaki, arroz y ensalada.",
        39900,
        0,
        "images/bento_akatsuki.jpg",
        "Principal"
    ),
    new Product("Yakitori Flame",
        "Brochetas de pollo glaseadas con salsa teriyaki.",
        19500,
        0,
        "images/yakitori_flame.jpg",
        "Principal"
    ),
    new Product("Dango Kawaii",
        "Brochetas de mochis tradicionales con salsa dulce.",
        11900,
        0,
        "images/dango_kawaii.jpg",
        "Postre"
    ),
    new Product("Matcha Dream",
        "Cheesecake de té matcha con crema y frutos rojos.",
        16900,
        0,
        "images/matcha_dream.jpg",
        "Postre"
    ),
    new Product("Bubble Tea Sakura",
        "Té con perlas de tapioca sabor fresa.",
        15900,
        0,
        "images/bubble_tea_sakura.jpg",
        "Bebida"
    ),
    new Product("Ramune Original",
        "Gaseosa japonesa tradicional.",
        9900,
        0,
        "images/ramune_original.jpg",
        "Bebida"
    ),
    new Product("Té Verde Matcha Frío",
        "Té verde refrescante con un toque dulce.",
        10900,
        0,
        "images/te_verde_matcha_frio.jpg",
        "Bebida"
    ),
    new Product("Sushi Premium",
        "Selección de nigiri y rolls frescos con salmón, atún y aguacate.",
        28900,
        0,
        "images/sushi_premiun.jpg",
        "Sushi"
    ),
    new Product("Udon Tempura",
        "Fideos gruesos en caldo dashi con tempura crujiente y cebollín.",
        28900,
        0,
        "images/udon_tempura.jpg",
        "Principal"
    ),
    new Product("Ramen Tonkotsu",
        "Caldo cremoso de cerdo, panceta, huevo marinado, narutomaki y bambú.",
        28900,
        0,
        "images/ramen_tonkotsu.jpg",
        "Principal"
    ),
    new Product("Bowl de Salmón",
        "Arroz, salmón fresco, edamame, aguacate y salsa teriyaki.",
        28900,
        0,
        "images/bowl_salmon.png",
        "Sushi"
    ),
    new Product("Mochi de Fresa",
        "Masa suave rellena de helado de fresa, fresca y cremosa.",
        28900,
        0,
        "images/moshi_fresa.png",
        "Postre"
    ),
]

export { Product, products }