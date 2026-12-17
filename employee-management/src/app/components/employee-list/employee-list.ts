import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html'
})
export class EmployeeList {
  employees = [
    { id: 101, name: 'Rahul Verma', email: 'rahul@company.com', department: 'IT', role: 'Developer' },
    { id: 102, name: 'Sneha Reddy', email: 'sneha@company.com', department: 'HR', role: 'HR Manager' },
    { id: 103, name: 'Kiran Kumar', email: 'kiran@company.com', department: 'Finance', role: 'Analyst' },
    { id: 104, name: 'Priya Sharma', email: 'priya@company.com', department: 'IT', role: 'QA Engineer' },
    { id: 105, name: 'Arjun Nair', email: 'arjun@company.com', department: 'Operations', role: 'Coordinator' }
  ];
}
