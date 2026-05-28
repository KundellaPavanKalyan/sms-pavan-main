import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SchoolApiService } from '../../core/services/school-api.service';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.css',
})
export class SiteFooterComponent implements OnInit {
  private readonly schoolApi = inject(SchoolApiService);
  readonly schoolTagline = signal<string | null>(null);

  ngOnInit(): void {
    this.schoolApi.getInfo().subscribe({
      next: (info) => this.schoolTagline.set(info.tagline),
      error: () => {},
    });
  }
}
