import { Component, ElementRef, HostListener, inject, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './main-header.component.html',
  styleUrl: './main-header.component.css',
})
export class MainHeaderComponent {
  private readonly router = inject(Router);
  readonly menuOpen = signal(false);
  readonly navOpen = signal(false);
  readonly menuContainer = viewChild<ElementRef<HTMLElement>>('menuContainer');

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  toggleNav(): void {
    this.navOpen.update((v) => !v);
    this.menuOpen.set(false);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  closeNav(): void {
    this.navOpen.set(false);
  }

  closeMenus(): void {
    this.closeMenu();
    this.closeNav();
  }

  goLogin(role: 'admin' | 'parent' | 'staff' | 'student'): void {
    this.closeMenu();
    void this.router.navigate(['/login', role]);
  }

  @HostListener('document:pointerdown', ['$event'])
  onDocPointerDown(ev: PointerEvent): void {
    if (!this.menuOpen()) return;
    const host = this.menuContainer()?.nativeElement;
    if (!host) return;
    const target = ev.target as Node | null;
    if (target && host.contains(target)) return;
    this.closeMenu();
  }
}
