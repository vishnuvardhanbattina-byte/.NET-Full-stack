import Employee, { EmpId } from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";
import { validate } from "../decorators/Required";

export class EmployeeService {
  employees: Employee[] = [];

  @LogMethod
  addEmployee(emp: Employee): void {
    if (validate(emp)) {
      this.employees.push(emp);
      console.log(`Added: ${emp.name}`);
    }
  }

  @LogMethod
  updateSalary(id: EmpId, salary: number): void {
    const emp = this.employees.find((e) => e.id === id);
    if (emp) {
      emp.salary = salary;
      console.log(`Updated ${emp.name}'s salary to ${salary}`);
    }
  }
}