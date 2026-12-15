import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCard, RouterLink],
  template: `
    <div class="top-bar">
      <h2>{{ selectedDept ? selectedDept + ' Department Students' : 'All Students' }}</h2>
      <div class="filters">
        <a routerLink="/students" class="chip">All</a>
        <a routerLink="/students" [queryParams]="{ department: 'CSE' }" class="chip">CSE</a>
        <a routerLink="/students" [queryParams]="{ department: 'ECE' }" class="chip">ECE</a>
        <a routerLink="/students" [queryParams]="{ department: 'IT' }" class="chip">IT</a>
      </div>
    </div>

    <div class="grid">
      @for (student of filteredStudents; track student.id) {
        <app-student-card [student]="student"></app-student-card>
      }
    </div>
  `,
  styles: [`
    .top-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; flex-wrap: wrap; gap: 10px; }
    .filters { display: flex; gap: 8px; }
    .chip { padding: 5px 12px; border: 1px solid #0284c7; border-radius: 16px; color: #0284c7; background: #fff; text-decoration: none; font-size: 14px; }
    .chip:hover { background: #0284c7; color: #fff; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 18px; }
  `]
})
export class Students implements OnInit {
  filteredStudents: Student[] = [];
  selectedDept: string | null = null;

  constructor(private studentService: StudentService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.selectedDept = params.get('department');
      const all = this.studentService.getAllStudents();
      this.filteredStudents = this.selectedDept
        ? all.filter(s => s.department.toLowerCase() === this.selectedDept!.toLowerCase())
        : all;
    });
  }
}
