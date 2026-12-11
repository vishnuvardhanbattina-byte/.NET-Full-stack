import { Product } from "../models/Product";

export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: number, newName: string, newPrice: number): void;
    deleteProduct(productId: number): void;
    getAllProducts(): Product[]; // Optional method to retrieve all products
    getProductById(productId: number): Product | undefined; // Optional method to retrieve a product by ID
}