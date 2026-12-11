import { ProductOperations } from "../interfaces/ProductOperations";
export declare class Product implements ProductOperations {
    private productId;
    private productName;
    private price;
    constructor(productId: number, productName: string, price: number);
    getAllProducts(): Product[];
    getProductById(productId: number): Product | undefined;
    addProduct(product: Product): void;
    updateProduct(productId: number, newName: string, newPrice: number): void;
    deleteProduct(productId: number): void;
    getProductId(): number;
    getProductName(): string;
    setProductName(name: string): void;
    getPrice(): number;
    setPrice(price: number): void;
}
//# sourceMappingURL=Product.d.ts.map