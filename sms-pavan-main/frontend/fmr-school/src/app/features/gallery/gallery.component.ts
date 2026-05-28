import { Component } from '@angular/core';
import { MainHeaderComponent } from '../../shared/main-header/main-header.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [MainHeaderComponent],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css',
})
export class GalleryComponent {}
