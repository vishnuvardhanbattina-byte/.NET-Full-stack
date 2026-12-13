import Employee from "./Employee";

export default class Department {
  employees: Employee[] = [];

  constructor(public name: string) {}

  add(emp: Employee): void {
    this.employees.push(emp);
  }

  getInfo(): { name: string; count: number } {
    return { name: this.name, count: this.employees.length };
  }
}