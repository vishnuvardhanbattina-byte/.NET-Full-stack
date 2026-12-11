"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price);
    }
    // Implementing ProductOperations interface methods
    getAllProducts() {
        throw new Error("Method not implemented.");
    }
    getProductById(productId) {
        throw new Error("Method not implemented.");
    }
    addProduct(product) {
        throw new Error("Method not implemented.");
    }
    updateProduct(productId, newName, newPrice) {
        throw new Error("Method not implemented.");
    }
    deleteProduct(productId) {
        throw new Error("Method not implemented.");
    }
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(name) {
        this.productName = name;
    }
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (price < 0) {
            throw new Error("Price cannot be negative.");
        }
        this.price = price;
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map