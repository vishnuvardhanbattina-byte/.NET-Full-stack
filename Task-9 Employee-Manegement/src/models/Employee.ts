import { LogClass } from "../decorators/LogClass";
import { Required } from "../decorators/Required";

export type EmpId = number | string;

export interface IEmployee {
  id: EmpId;
  name: string;
  email: string;
  salary: number;
  active: boolean;
  phone?: string;
}

@LogClass
export default class Employee implements IEmployee {
  @Required id: EmpId;
  @Required name: string;
  @Required email: string;
  salary: number;
  active: boolean;
  phone?: string;

  constructor(id: EmpId, name: string, email: string, salary: number, active = true, phone?: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.salary = salary;
    this.active = active;
    this.phone = phone;
  }
}