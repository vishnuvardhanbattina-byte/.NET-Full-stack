"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    displayRole() {
        console.log(`Role: Customer | ID: ${this.userId} | Name: ${this.name}`);
    }
    viewProducts(products) {
        console.log("\nAvailable Products:");
        products.forEach(p => {
            console.log(`- [${p.getProductId()}] ${p.getProductName()}: $${p.getPrice()}`);
        });
    }
    // Implementation
    placeOrder(productName, quantity, couponCode) {
        const orderId = ShoppingUtils_1.ShoppingUtils.generateOrderId();
        const qty = quantity ?? 1;
        const unitPrice = 500;
        const discountPercent = couponCode === "SAVE10" ? 10 : 0;
        const total = ShoppingUtils_1.ShoppingUtils.calculateTotal(unitPrice, qty, discountPercent);
        const summary = `Order ${orderId} | Product: ${productName} | Qty: ${qty}` +
            (couponCode ? ` | Coupon: ${couponCode}` : "") +
            ` | Total: $${total}`;
        console.log(summary);
        return summary;
    }
}
exports.Customer = Customer;
//# sourceMappingURL=Customer.js.map