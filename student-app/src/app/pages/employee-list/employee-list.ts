import { Component } from '@angular/core';
import { EmployeeType } from '../../types/employee-types';
import { employees } from '../../model/employee-model';

@Component({
  imports: [],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  allEmployees:EmployeeType[]=employees;
}
