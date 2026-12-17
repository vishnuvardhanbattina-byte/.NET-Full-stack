import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-dashboard.html'
})
export class EmployeeDashboard {
  profile = {
    id: 101,
    name: 'Rahul Verma',
    email: 'employee@gmail.com',
    department: 'IT',
    designation: 'Software Developer'
  };

  tasks = [
    { title: 'Build Login Module', deadline: '20-12-2026', status: 'Completed' },
    { title: 'Implement Route Guards', deadline: '22-12-2026', status: 'In Progress' },
    { title: 'Write Unit Tests', deadline: '25-12-2026', status: 'Pending' }
  ];

  constructor(public authService: AuthService) {}
}
