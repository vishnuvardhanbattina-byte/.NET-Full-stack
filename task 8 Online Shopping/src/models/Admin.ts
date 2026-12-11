import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {
    private productStorage: Storage<Product>;

    constructor(userId: number, name: string, email: string, productStorage: Storage<Product>) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }

    //add implementations for ProductOperations methods
    getAllProducts(): Product[] {
        throw new Error("Method not implemented.");
    }
    getProductById(productId: number): Product | undefined {
        throw new Error("Method not implemented.");
    }

    public displayRole(): void {
        console.log(`Role: Admin | ID: ${this.userId} | Name: ${this.name}`);
    }

    public addProduct(product: Product): void {
        this.productStorage.addItem(product);
        console.log(`Added Product: ${product.getProductName()} ($${product.getPrice()})`);
    }

    public updateProduct(productId: number, newName: string, newPrice: number): void {
        const product = this.productStorage.getAllItems().find(p => p.getProductId() === productId);
        if (product) {
            product.setProductName(newName);
            product.setPrice(newPrice);
            console.log(`Updated Product ID ${productId}: ${newName} ($${newPrice})`);
        } else {
            console.log(`Product ID ${productId} not found.`);
        }
    }

    public deleteProduct(productId: number): void {
        const products = this.productStorage.getAllItems();
        const index = products.findIndex(p => p.getProductId() === productId);
        const productToRemove = products[index];

        if (index !== -1 && productToRemove) {
            const removed = productToRemove.getProductName();
            this.productStorage.removeItem(index);
            console.log(`Deleted Product: ${removed}`);
        } else {
            console.log(`Product ID ${productId} not found.`);
        }
    }
}