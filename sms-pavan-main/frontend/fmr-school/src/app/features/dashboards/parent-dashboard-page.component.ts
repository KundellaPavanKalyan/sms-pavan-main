import { Component, inject, signal } from '@angular/core';
import { DashboardShellComponent } from '../../shared/dashboard-shell/dashboard-shell.component';
import { AuthService } from '../../core/services/auth.service';

type ParentSection = 'attendance' | 'exam-result' | 'homework' | 'fee-payments';

@Component({
  selector: 'app-parent-dashboard-page',
  standalone: true,
  imports: [DashboardShellComponent],
  templateUrl: './parent-dashboard-page.component.html',
  styleUrl: './parent-dashboard-page.component.css',
})
export class ParentDashboardPageComponent {
  private readonly auth = inject(AuthService);
  readonly username = () => this.auth.auth()?.username ?? '';
  active = signal<ParentSection>('attendance');

  select(s: ParentSection): void {
    this.active.set(s);
  }
}
