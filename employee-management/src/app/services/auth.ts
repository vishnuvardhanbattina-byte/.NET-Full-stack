import { Injectable } from '@angular/core';

export interface User {
  email: string;
  role: 'ADMIN' | 'EMPLOYEE';
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private users = [
    { email: 'admin@gmail.com', password: 'Admin@123', role: 'ADMIN' as const, name: 'Admin User' },
    { email: 'employee@gmail.com', password: 'Employee@123', role: 'EMPLOYEE' as const, name: 'Rahul Verma' }
  ];

  login(email: string, password: string): User | null {
    const found = this.users.find(u => u.email === email && u.password === password);
    if (found) {
      const user: User = { email: found.email, role: found.role, name: found.name };
      localStorage.setItem('currentUser', JSON.stringify(user));
      return user;
    }
    return null;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    const data = localStorage.getItem('currentUser');
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  getRole(): string | null {
    return this.getCurrentUser()?.role ?? null;
  }
}
