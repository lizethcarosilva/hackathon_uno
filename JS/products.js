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
const products = [
    new Product("Sakura Roll",
        "Roll de salmón fresco, aguacate y queso crema.",
        28900,
        10,
        "Sakura Roll.png",
        "Sushi"
    ),
    new Product("Ramen Kitsune",
        "Caldo tonkotsu con cerdo, huevo marinado y fideos artesanales.",
        34500,
        0,
        "Ramen Kitsune.png",
        "Principal"
    ),
    new Product("Onigiri Neko",
        "Triángulo de arroz relleno de atún picante y alga nori.",
        12900,
        0,
        "Onigiri Neko.png",
        "Entradas"
    ),
    new Product("Tempura Mori",
        "Camarones y vegetales rebozados con salsa tentsuyu.",
        22900,
        0,
        "Tempura Mori.png",
        "Entradas"
    ),
    new Product("Curry Samurai",
        "Arroz japonés con curry suave y pollo crujiente.",
        31900,
        0,
        "Curry Samurai.png",
        "Principal"
    ),
    new Product("Gyoza Dragon",
        "Seis empanadillas japonesas rellenas de cerdo y vegetales.",
        18900,
        0,
        "Gyoza Dragon.png",
        "Entradas"
    ),
    new Product("Bento Akatsuki",
        "Caja con sushi, pollo teriyaki, arroz y ensalada.",
        39900,
        0,
        "Bento Akatsuki.png",
        "Principal"
    ), 
    new Product("Yakitori Flame",
        "Brochetas de pollo glaseadas con salsa teriyaki.",
        19500,
        0,
        "Yakitori Flame.png",
        "Principal"
    ),
    new Product("Dango Kawaii",
        "Brochetas de mochis tradicionales con salsa dulce.",
        11900,
        0,
        "Dango Kawaii.png",
        "Postre"
    ),
    new Product("Matcha Dream",
        "Cheesecake de té matcha con crema y frutos rojos.",
        16900,
        0,
        "Matcha Dream.png",
        "Postre"
    ),
    new Product("Bubble Tea Sakura",
        "Té con perlas de tapioca sabor fresa.",
        15900,
        0,
        "Bubble Tea Sakura.png",
        "Bebida"
    ),
    new Product("Ramune Original",
        "Gaseosa japonesa tradicional.",
        9900,
        0,
        "Ramune Original.png",
        "Bebida"
    ),
    new Product("Té Verde Matcha Frío",
        "Té verde refrescante con un toque dulce.",
        10900,
        0,
        "Té Verde Matcha Frío.png",
        "Bebida"
    ),
    
]

export { Product, products }