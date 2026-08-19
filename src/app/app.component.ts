import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Service { number: string; title: string; description: string; image: string; }

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  menuOpen = signal(false);
  scrolled = signal(false);
  submitted = signal(false);

  services: Service[] = [
    { number: '01', title: 'IT Consultancy', description: 'Practical technology strategy, systems planning and expert guidance aligned with your business goals.', image: 'assets/images/it-consultancy.png' },
    { number: '02', title: 'Custom Software', description: 'Purpose-built applications that simplify operations, connect teams and support sustainable growth.', image: 'assets/images/software-development.png' },
    { number: '03', title: 'E-Commerce', description: 'Secure, scalable storefronts and connected commerce systems designed to turn visits into revenue.', image: 'assets/images/ecommerce-solutions.png' },
    { number: '04', title: 'Web Portals', description: 'Intuitive platforms for customers, communities and internal teams, built around real workflows.', image: 'assets/images/secure-web-portals.png' },
    { number: '05', title: 'IT Services', description: 'Flexible technology support, integrations and digital services tailored to changing business requirements.', image: 'assets/images/hero-digital-platform.png' },
    { number: '06', title: 'Software Publishing', description: 'From concept to launch, we package and publish dependable software products ready to scale.', image: 'assets/images/digital-products.png' }
  ];

  @HostListener('window:scroll') onScroll(): void { this.scrolled.set(window.scrollY > 24); }
  toggleMenu(): void { this.menuOpen.update(value => !value); }
  closeMenu(): void { this.menuOpen.set(false); }
  submitForm(): void { this.submitted.set(true); }
}
