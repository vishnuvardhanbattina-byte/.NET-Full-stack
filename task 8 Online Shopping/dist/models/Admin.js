"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email, productStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }
    //add implementations for ProductOperations methods
    getAllProducts() {
        throw new Error("Method not implemented.");
    }
    getProductById(productId) {
        throw new Error("Method not implemented.");
    }
    displayRole() {
        console.log(`Role: Admin | ID: ${this.userId} | Name: ${this.name}`);
    }
    addProduct(product) {
        this.productStorage.addItem(product);
        console.log(`Added Product: ${product.getProductName()} ($${product.getPrice()})`);
    }
    updateProduct(productId, newName, newPrice) {
        const product = this.productStorage.getAllItems().find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(newName);
            product.setPrice(newPrice);
            console.log(`Updated Product ID ${productId}: ${newName} ($${newPrice})`);
        }
        else {
            console.log(`Product ID ${productId} not found.`);
        }
    }
    deleteProduct(productId) {
        const products = this.productStorage.getAllItems();
        const index = products.findIndex(p => p.getProductId() === productId);
        const productToRemove = products[index];
        if (index !== -1 && productToRemove) {
            const removed = productToRemove.getProductName();
            this.productStorage.removeItem(index);
            console.log(`Deleted Product: ${removed}`);
        }
        else {
            console.log(`Product ID ${productId} not found.`);
        }
    }
}
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map