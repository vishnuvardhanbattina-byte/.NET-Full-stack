import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      <img [src]="student.image" [alt]="student.name" />
      <h3>{{ student.name }}</h3>
      <p><strong>Roll No:</strong> {{ student.rollNumber }}</p>
      <p><strong>Department:</strong> {{ student.department }}</p>
      <a [routerLink]="['/students', student.id]" class="btn">View Details</a>
    </div>
  `,
  styles: [`
    .card { background: #fff; border: 1px solid #bae6fd; border-radius: 8px; padding: 18px; text-align: center; }
    img { width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin-bottom: 10px; border: 2px solid #0284c7; }
    h3 { margin: 6px 0; color: #0f172a; }
    p { margin: 4px 0; font-size: 14px; color: #334155; }
  `]
})
export class StudentCard {
  @Input({ required: true }) student!: Student;
}
