import { Component, inject, signal } from '@angular/core';
import { DashboardShellComponent } from '../../shared/dashboard-shell/dashboard-shell.component';
import { AuthService } from '../../core/services/auth.service';

type StaffModule =
  | 'profile'
  | 'attendance'
  | 'academic-tools'
  | 'exams'
  | 'communication'
  | 'finance'
  | 'library-inventory'
  | 'reports';

@Component({
  selector: 'app-staff-dashboard-page',
  standalone: true,
  imports: [DashboardShellComponent],
  templateUrl: './staff-dashboard-page.component.html',
  styleUrl: './staff-dashboard-page.component.css',
})
export class StaffDashboardPageComponent {
  private readonly auth = inject(AuthService);

  readonly username = () => this.auth.auth()?.username ?? '';

  readonly modules: { id: StaffModule; label: string }[] = [
    { id: 'profile', label: 'Personal Profile' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'academic-tools', label: 'Academic Tools' },
    { id: 'exams', label: 'Exams' },
    { id: 'communication', label: 'Communication' },
    { id: 'finance', label: 'Finance' },
    { id: 'library-inventory', label: 'Library / Inventory' },
    { id: 'reports', label: 'Reports & Analytics' },
  ];

  active = signal<StaffModule>('profile');

  select(id: StaffModule): void {
    this.active.set(id);
  }
}
