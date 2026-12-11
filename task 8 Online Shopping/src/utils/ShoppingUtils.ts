export namespace ShoppingUtils {
    export function calculateDiscount(amount: number, discountPercent: number): number {
        return (amount * discountPercent) / 100;
    }

    export function calculateTotal(price: number, quantity: number, discountPercent: number = 0): number {
        const subtotal = price * quantity;
        const discount = calculateDiscount(subtotal, discountPercent);
        return subtotal - discount;
    }

    export function generateOrderId(): string {
        return "ORD-" + Math.floor(1000 + Math.random() * 9000);
    }
}