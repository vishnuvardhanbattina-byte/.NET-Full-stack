import Employee, { EmpId } from "./Employee";

export default class Manager extends Employee {
  constructor(id: EmpId, name: string, email: string, salary: number, public dept: string) {
    super(id, name, email, salary);
  }
}