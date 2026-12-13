let student = {};
Object.defineProperty(student, "name", { value: "vishnu", enumerable: false, configurable: true });
Object.defineProperty(student, "role", { value: "developer", enumerable: false });
console.log(Object.keys(student));
console.log(student);
delete student.name;
console.log(student);
export {};
//# sourceMappingURL=app.js.map