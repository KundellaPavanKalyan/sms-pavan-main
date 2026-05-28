import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../shared/site-footer/site-footer.component';
import { AdmissionsApiService } from '../../core/services/admissions-api.service';
import { ContactApiService } from '../../core/services/contact-api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, RouterLink, SiteFooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly admissionsApi = inject(AdmissionsApiService);
  private readonly contactApi = inject(ContactApiService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly heroImages = ['/Schoolimage1.jpg', '/Schoolimage3.jpg', '/Schoolimages2.jpg', '/Classroom.png'];
  eventVideos: { title: string; url: SafeResourceUrl }[] = [];
  currentHeroIndex = 0;
  private heroTimer: ReturnType<typeof setInterval> | null = null;
  readonly videoScrollPaused = signal(false);

  admission = {
    parentName: '',
    email: '',
    phone: '',
    studentName: '',
    grade: '',
    message: '',
  };

  contact = {
    name: '',
    email: '',
    phone: '',
    message: '',
  };

  get eventVideosDoubled() {
    return [...this.eventVideos, ...this.eventVideos];
  }

  ngOnInit(): void {
    const raw = [
      { title: 'Annual Day Highlights', url: 'https://www.youtube.com/embed/YJn7lrkwFno' },
      { title: 'Science Exhibition', url: 'https://www.youtube.com/embed/aqz-KE-bpKQ' },
      { title: 'Sports Day Moments', url: 'https://www.youtube.com/embed/ysz5S6PUM-U' },
      { title: 'Cultural Fest', url: 'https://www.youtube.com/embed/jNQXAC9IVRw' },
    ];
    this.eventVideos = raw.map((v) => ({
      title: v.title,
      url: this.sanitizer.bypassSecurityTrustResourceUrl(v.url),
    }));

    this.heroTimer = setInterval(() => {
      this.currentHeroIndex = (this.currentHeroIndex + 1) % this.heroImages.length;
    }, 4000);
  }

  ngOnDestroy(): void {
    if (this.heroTimer) clearInterval(this.heroTimer);
  }

  prevHero(): void {
    this.currentHeroIndex =
      this.currentHeroIndex === 0 ? this.heroImages.length - 1 : this.currentHeroIndex - 1;
  }

  nextHero(): void {
    this.currentHeroIndex = (this.currentHeroIndex + 1) % this.heroImages.length;
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  submitAdmission(ev: Event): void {
    ev.preventDefault();
    this.admissionsApi.submitEnquiry({ ...this.admission }).subscribe({
      next: () => {
        alert('Thank you for your interest! We will contact you soon.');
        this.admission = { parentName: '', email: '', phone: '', studentName: '', grade: '', message: '' };
      },
      error: () => alert('Could not submit enquiry. Is the API running?'),
    });
  }

  submitContact(ev: Event): void {
    ev.preventDefault();
    this.contactApi.submitMessage({ ...this.contact }).subscribe({
      next: () => {
        alert('Thank you for contacting us! We will get back to you soon.');
        this.contact = { name: '', email: '', phone: '', message: '' };
      },
      error: () => alert('Could not submit message. Is the API running?'),
    });
  }
}
