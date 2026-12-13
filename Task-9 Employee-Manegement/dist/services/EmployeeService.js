"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeeService = void 0;
const LogMethod_1 = require("../decorators/LogMethod");
const Required_1 = require("../decorators/Required");
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(emp) {
        if ((0, Required_1.validate)(emp)) {
            this.employees.push(emp);
            console.log(`Added: ${emp.name}`);
        }
    }
    updateSalary(id, salary) {
        const emp = this.employees.find((e) => e.id === id);
        if (emp) {
            emp.salary = salary;
            console.log(`Updated ${emp.name}'s salary to ${salary}`);
        }
    }
}
exports.EmployeeService = EmployeeService;
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "addEmployee", null);
__decorate([
    LogMethod_1.LogMethod
], EmployeeService.prototype, "updateSalary", null);
