"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Product_1 = require("./models/Product");
const Storage_1 = require("./generics/Storage");
// 1. Generic Storage
const productStorage = new Storage_1.Storage();
const customerStorage = new Storage_1.Storage();
const orderStorage = new Storage_1.Storage();
// 2. Users & Roles
const admin = new Admin_1.Admin(1, "Vishnu", "admin@shop.com", productStorage);
const customer = new Customer_1.Customer(101, "Arjun", "arjun@gmail.com");
customerStorage.addItem(customer);
admin.login();
admin.displayRole();
customer.login();
customer.displayRole();
// 3. Admin Operations
console.log("\n--- Admin Operations ---");
const p1 = new Product_1.Product(1, "Laptop", 1200);
const p2 = new Product_1.Product(2, "Phone", 800);
const p3 = new Product_1.Product(3, "Mouse", 50);
admin.addProduct(p1);
admin.addProduct(p2);
admin.addProduct(p3);
admin.updateProduct(2, "Smartphone Pro", 950);
admin.deleteProduct(3);
// 4. Encapsulation Validation
console.log("\n--- Price Validation ---");
try {
    p1.setPrice(-100);
}
catch (err) {
    console.log("Error:", err.message);
}
// 5. Customer Viewing Products & Placing Orders (Overloading)
customer.viewProducts(productStorage.getAllItems());
console.log("\n--- Placing Orders ---");
orderStorage.addItem(customer.placeOrder("Laptop"));
orderStorage.addItem(customer.placeOrder("Smartphone Pro", 2));
orderStorage.addItem(customer.placeOrder("Laptop", 2, "SAVE10"));
// 6. Storage Counts
console.log("\n--- Storage Summary ---");
console.log("Products:", productStorage.getAllItems().length);
console.log("Customers:", customerStorage.getAllItems().length);
console.log("Orders:", orderStorage.getAllItems().length);
//# sourceMappingURL=main.js.map