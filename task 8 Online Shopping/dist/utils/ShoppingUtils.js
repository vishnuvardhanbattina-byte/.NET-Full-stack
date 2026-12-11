"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    function calculateDiscount(amount, discountPercent) {
        return (amount * discountPercent) / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity, discountPercent = 0) {
        const subtotal = price * quantity;
        const discount = calculateDiscount(subtotal, discountPercent);
        return subtotal - discount;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        return "ORD-" + Math.floor(1000 + Math.random() * 9000);
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
//# sourceMappingURL=ShoppingUtils.js.map