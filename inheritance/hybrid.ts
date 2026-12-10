abstract class Employee {
  id: number;
  name: string;
  salary: number;
  constructor(id: number, name: string, salary: number) {
    this.id = id;
    this.name = name;
    this.salary = salary;
  }
  displayDetails(): void {
    console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
  }
  abstract calculateSalary(): void;
}
interface Developer extends Employee {
  writeCode(): void;
  debugCode(): void;
}
interface Test extends Employee {
  manualTesting(): void;
  findBugs(): void;
}
interface SeniorDeveloper extends Developer {
  reviewCode(): void;
  designSystem(): void;
}
interface AutomationTester extends Test {
  writeTestScript(): void;
  executeScript(): void;
}
class ProjectLead extends Employee implements SeniorDeveloper, AutomationTester {
  bonus: number;
  constructor(id: number, name: string, salary: number, bonus: number) {
    super(id, name, salary);
    this.bonus = bonus;
  }
  override displayDetails(): void {
    super.displayDetails();
    console.log(`Role: Project Lead, Bonus: ${this.bonus}`);
  }
  calculateSalary(): void {
    console.log(`Total Salary for ${this.name}: ${this.salary + this.bonus}`);
  }
  writeCode(): void {
    console.log(`${this.name} is writing code.`);
  }
  debugCode(): void {
    console.log(`${this.name} is debugging code.`);
  }
  reviewCode(): void {
    console.log(`${this.name} is reviewing code.`);
  }
  designSystem(): void {
    console.log(`${this.name} is designing the system.`);
  }
  manualTesting(): void {
    console.log(`${this.name} is performing manual testing.`);
  }
  findBugs(): void {
    console.log(`${this.name} is finding bugs.`);
  }
  writeTestScript(): void {
    console.log(`${this.name} is writing test scripts.`);
  }
  executeScript(): void {
    console.log(`${this.name} is executing test scripts.`);
  }
  assignTasks(): void {
    console.log(`${this.name} is assigning tasks.`);
  }
  monitorProject(): void {
    console.log(`${this.name} is monitoring the project.`);
  }
  generateReport(): void {
    console.log(`${this.name} is generating the project report.`);
  }
}
const lead = new ProjectLead(101, "AkshayMonika", 95000, 15000);
lead.displayDetails();
lead.calculateSalary();
lead.writeCode();
lead.reviewCode();
lead.manualTesting();
lead.executeScript();
lead.assignTasks();
lead.monitorProject();
lead.generateReport();