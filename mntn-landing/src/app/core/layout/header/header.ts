import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface NavLink {
  label: string;
  href: string;
}

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  navLinks: NavLink[] = [
    { label: 'Adventure', href: '#adventure' },
    { label: 'Route to top', href: '#features' },
    { label: 'Blog', href: '#blog' },
  ];

  isMenuOpen = false;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
