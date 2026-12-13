"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Department {
    constructor(name) {
        this.name = name;
        this.employees = [];
    }
    add(emp) {
        this.employees.push(emp);
    }
    getInfo() {
        return { name: this.name, count: this.employees.length };
    }
}
exports.default = Department;
