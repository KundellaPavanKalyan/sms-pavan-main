import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainHeaderComponent } from '../../shared/main-header/main-header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [MainHeaderComponent, RouterOutlet],
  template: `<app-main-header /><main class="main-shell"><router-outlet /></main>`,
  styles: [
    `
      .main-shell {
        min-height: calc(100vh - 64px);
      }
    `,
  ],
})
export class MainLayoutComponent {}
