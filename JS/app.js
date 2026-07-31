import { Product, products } from "./products.js"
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
if (localStorage.getItem("cartList")) {
    cartList = JSON.parse(localStorage.getItem("cartList"));
}


function addToCart(index){
    let item = new Item(products[index], 1);
    cartList.push(item);
    localStorage.setItem("cartList", JSON.stringify(cartList));
    renderizeCartList();
}