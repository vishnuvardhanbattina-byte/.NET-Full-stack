import Employee from "./models/Employee";
import Department from "./models/Department";
import Manager from "./models/Manager";
import { EmployeeService } from "./services/EmployeeService";

const service = new EmployeeService();
const dept = new Department("IT");

const e1 = new Employee(101, "Ananya", "ananya@mail.com", 50000);
const m1 = new Manager("M1", "Vikram", "vikram@mail.com", 90000, "IT");
const badEmp = new Employee(102, "Rohan", "", 40000);

service.addEmployee(e1);
service.addEmployee(m1);
service.addEmployee(badEmp);

service.updateSalary(101, 60000);

dept.add(e1);
dept.add(m1);
console.log("Department:", dept.getInfo());