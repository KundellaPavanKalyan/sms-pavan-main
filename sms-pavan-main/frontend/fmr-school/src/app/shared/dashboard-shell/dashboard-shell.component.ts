import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard-shell',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard-shell.component.html',
  styleUrl: './dashboard-shell.component.css',
})
export class DashboardShellComponent {
  @Input({ required: true }) tagline!: string;
  /** Modifier: emerald | blue | amber | purple */
  @Input() tone: 'emerald' | 'blue' | 'amber' | 'purple' = 'emerald';

  private readonly auth = inject(AuthService);

  get username(): string {
    return this.auth.auth()?.username ?? 'User';
  }

  logout(): void {
    this.auth.logout();
  }
}
