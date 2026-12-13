// import { callUsers } from "./model/Users.js";
// import { Product } from "./model/Products.js";
// import { Order } from "./model/Orders.js";
// let user = callUsers({ name: "sai", phoneNo: 9177599123, address: "Hyderabad", age: 22, email: "sai@gmail.com" });
// console.log(user);

// class Display extends Product {
//     static callProductProperties() {
//         let p1 = new Product({ name: "laptop", brand: "Hp", price: 5200 });
//         console.log(p1.getProducts());
//         p1.productDetails.name = "Mobile";
//         p1.productDetails.brand = "One Plus";

//         console.log("Updated Product Name :", p1.getProducts());
//     }
// }

// Display.callProductProperties();
// let order1 = new Order({
//     orderId: 101,
//     productName: "One Plus Mobile",
//     quantity: 1,
//     totalPrice: 5200,
//     status: "Pending",
//     orderDate: "11-12-2026",
//     payment: "Paid"
// });

// console.log("Order Details :", order1.getOrder());
// order1.updateStatus("Delivered");
// console.log("Updated Order Status :", order1.getOrder());



// import { College } from "./Decorator/College.js";
// import { Subject } from "./Decorator/Subject.js";
// let c1 = new College("Gudlavalleru Engineering College");
// console.log("College Name:", c1.name);

// let s1 = new Subject("TypeScript");
// console.log("Subject Name:", s1.name);


import { Employee } from "./Decorator/AuthUser.js";
let emp1 = new Employee();
emp1.login("admin@gmail.com", "admin@123");
emp1.login("user@gmail.com", "user@123");


// let arr=[10,20,30,40]
// let arr1=[40,50,60,70]
// let arr2=[...arr,...arr1,"Hello",true,null,]
// console.log(arr2)