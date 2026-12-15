import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="box">
      @if (student) {
        <img [src]="student.image" [alt]="student.name" style="width:100px; height:100px; border-radius:50%; margin-bottom:10px;" />
        <h2>{{ student.name }}</h2>
        <p><strong>ID:</strong> {{ student.id }} | <strong>Roll No:</strong> {{ student.rollNumber }}</p>
        <p><strong>Department:</strong> {{ student.department }} | <strong>Year:</strong> {{ student.year }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <a routerLink="/students" class="btn">Back to Students</a>
      } @else {
        <h2>Student Not Found</h2>
        <p>Invalid student ID.</p>
        <a routerLink="/students" class="btn">Back to Students</a>
      }
    </div>
  `
})
export class StudentDetails implements OnInit {
  student?: Student;

  constructor(private route: ActivatedRoute, private studentService: StudentService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = this.studentService.getStudentById(id);
  }
}
