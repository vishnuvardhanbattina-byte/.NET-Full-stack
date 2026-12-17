import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';
import { EmployeeList } from '../employee-list/employee-list';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, EmployeeList],
  templateUrl: './admin-dashboard.html'
})
export class AdminDashboard {
  totalEmployees = 5;
  constructor(public authService: AuthService) {}
}
