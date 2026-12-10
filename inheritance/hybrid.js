"use strict";
class Employee {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    displayDetails() {
        console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
    }
}
class ProjectLead extends Employee {
    bonus;
    constructor(id, name, salary, bonus) {
        super(id, name, salary);
        this.bonus = bonus;
    }
    displayDetails() {
        super.displayDetails();
        console.log(`Role: Project Lead, Bonus: ${this.bonus}`);
    }
    calculateSalary() {
        console.log(`Total Salary for ${this.name}: ${this.salary + this.bonus}`);
    }
    writeCode() {
        console.log(`${this.name} is writing code.`);
    }
    debugCode() {
        console.log(`${this.name} is debugging code.`);
    }
    reviewCode() {
        console.log(`${this.name} is reviewing code.`);
    }
    designSystem() {
        console.log(`${this.name} is designing the system.`);
    }
    manualTesting() {
        console.log(`${this.name} is performing manual testing.`);
    }
    findBugs() {
        console.log(`${this.name} is finding bugs.`);
    }
    writeTestScript() {
        console.log(`${this.name} is writing test scripts.`);
    }
    executeScript() {
        console.log(`${this.name} is executing test scripts.`);
    }
    assignTasks() {
        console.log(`${this.name} is assigning tasks.`);
    }
    monitorProject() {
        console.log(`${this.name} is monitoring the project.`);
    }
    generateReport() {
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
