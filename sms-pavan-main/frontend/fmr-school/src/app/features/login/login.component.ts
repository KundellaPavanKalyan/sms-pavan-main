import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService, UserRole } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  role = signal<UserRole>('admin');
  roleLabel = signal('Admin');
  username = '';
  password = '';
  error = signal<string | null>(null);

  ngOnInit(): void {
    const r = this.route.snapshot.paramMap.get('role') ?? 'admin';
    const valid: UserRole[] = ['admin', 'staff', 'parent', 'student'];
    const role = (valid.includes(r as UserRole) ? r : 'admin') as UserRole;
    this.role.set(role);
    this.roleLabel.set(role.charAt(0).toUpperCase() + role.slice(1));
  }

  submit(ev: Event): void {
    ev.preventDefault();
    this.error.set(null);
    this.auth.login(this.username, this.password, this.role()).subscribe({
      next: () => void this.router.navigateByUrl(`/app/${this.role()}`),
      error: () => this.error.set('Invalid username or password'),
    });
  }
}
