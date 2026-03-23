import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear = new Date().getFullYear();

  blogLinks = [
    'About hiking',
    'Where to hike next',
    'Perfect hiking gear',
    'Hiking difficulty levels',
  ];

  mntnLinks = [
    'The Team',
    'Blog',
    'Careers',
    'Media Kit',
  ];
}
