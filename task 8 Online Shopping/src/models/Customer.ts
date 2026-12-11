import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export class Customer extends User {
    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log(`Role: Customer | ID: ${this.userId} | Name: ${this.name}`);
    }

    public viewProducts(products: Product[]): void {
        console.log("\nAvailable Products:");
        products.forEach(p => {
            console.log(`- [${p.getProductId()}] ${p.getProductName()}: $${p.getPrice()}`);
        });
    }

    // Method Overloading Signatures
    public placeOrder(productName: string): string;
    public placeOrder(productName: string, quantity: number): string;
    public placeOrder(productName: string, quantity: number, couponCode: string): string;

    // Implementation
    public placeOrder(productName: string, quantity?: number, couponCode?: string): string {
        const orderId = ShoppingUtils.generateOrderId();
        const qty = quantity ?? 1;
        const unitPrice = 500;
        const discountPercent = couponCode === "SAVE10" ? 10 : 0;
        const total = ShoppingUtils.calculateTotal(unitPrice, qty, discountPercent);

        const summary = `Order ${orderId} | Product: ${productName} | Qty: ${qty}` +
            (couponCode ? ` | Coupon: ${couponCode}` : "") +
            ` | Total: $${total}`;

        console.log(summary);
        return summary;
    }
}