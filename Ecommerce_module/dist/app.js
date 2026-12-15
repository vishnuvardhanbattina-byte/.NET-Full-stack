// let student: any = {};
// Object.defineProperty(student, "name", { value: "vishnu", enumerable: false, configurable: true });
// Object.defineProperty(student, "role", { value: "developer", enumerable: false });
// console.log(Object.keys(student));
// console.log(student);
// delete student.name;
// console.log(student);
//factory decorator
import { AdminDashBoard, UserDashBoard } from "./Decorator/RoleBaseAccess.js"; // adjust path to match your file name
new AdminDashBoard().display();
new UserDashBoard().display();
//# sourceMappingURL=app.js.map