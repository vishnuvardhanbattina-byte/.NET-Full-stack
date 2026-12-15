import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 101, name: 'Aarav Sharma', rollNumber: '22IT101', department: 'IT', email: 'aarav@college.edu', year: '4th Year', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { id: 102, name: 'Priya Nair', rollNumber: '22CS102', department: 'CSE', email: 'priya@college.edu', year: '3rd Year', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
    { id: 103, name: 'Rohan Verma', rollNumber: '22EC103', department: 'ECE', email: 'rohan@college.edu', year: '4th Year', image: 'https://randomuser.me/api/portraits/men/45.jpg' },
    { id: 104, name: 'Sneha Reddy', rollNumber: '22IT104', department: 'IT', email: 'sneha@college.edu', year: '2nd Year', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
    { id: 105, name: 'Karthik Rao', rollNumber: '22CS105', department: 'CSE', email: 'karthik@college.edu', year: '4th Year', image: 'https://randomuser.me/api/portraits/men/22.jpg' },
    { id: 106, name: 'Ananya Das', rollNumber: '22EC106', department: 'ECE', email: 'ananya@college.edu', year: '3rd Year', image: 'https://randomuser.me/api/portraits/women/26.jpg' }
  ];

  getAllStudents(): Student[] {
    return this.students;
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find(s => s.id === id);
  }
}
