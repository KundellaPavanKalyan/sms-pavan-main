import { Component, inject, signal } from '@angular/core';
import { DashboardShellComponent } from '../../shared/dashboard-shell/dashboard-shell.component';
import { AuthService } from '../../core/services/auth.service';

type StudentModule = 'academics' | 'attendance' | 'communication' | 'finance' | 'library';

@Component({
  selector: 'app-student-dashboard-page',
  standalone: true,
  imports: [DashboardShellComponent],
  templateUrl: './student-dashboard-page.component.html',
  styleUrl: './student-dashboard-page.component.css',
})
export class StudentDashboardPageComponent {
  private readonly auth = inject(AuthService);
  readonly username = () => this.auth.auth()?.username ?? '';

  readonly modules: { id: StudentModule; label: string }[] = [
    { id: 'academics', label: 'Academics' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'communication', label: 'Communication' },
    { id: 'finance', label: 'Finance' },
    { id: 'library', label: 'Library' },
  ];

  active = signal<StudentModule>('academics');

  select(id: StudentModule): void {
    this.active.set(id);
  }

  quick(id: StudentModule): void {
    this.active.set(id);
  }
}
