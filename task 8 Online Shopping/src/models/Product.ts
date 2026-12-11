import { ProductOperations } from "../interfaces/ProductOperations";

export class Product implements ProductOperations {
    private productId: number;
    private productName: string;
    private price: number;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.price = 0;
        this.setPrice(price); 
        
    }

    // Implementing ProductOperations interface methods
    getAllProducts(): Product[] {
        throw new Error("Method not implemented.");
    }
    getProductById(productId: number): Product | undefined {
        throw new Error("Method not implemented.");
    }
    addProduct(product: Product): void {
        throw new Error("Method not implemented.");
    }
    updateProduct(productId: number, newName: string, newPrice: number): void {
        throw new Error("Method not implemented.");
    }
    deleteProduct(productId: number): void {
        throw new Error("Method not implemented.");
    }

    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public setProductName(name: string): void {
        this.productName = name;
    }

    public getPrice(): number {
        return this.price;
    }

    public setPrice(price: number): void {
        if (price < 0) {
            throw new Error("Price cannot be negative.");
        }
        this.price = price;
    }
}