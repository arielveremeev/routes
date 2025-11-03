import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <section class="container menu">
      <h2>Menu</h2>
      <nav class="tabs">
        <a routerLink="appetizers" class="tab">Appetizers</a>
        <a routerLink="main-courses" class="tab">Main Courses</a>
        <a routerLink="desserts" class="tab">Desserts</a>
      </nav>
      <div class="menu-outlet"><router-outlet></router-outlet></div>
    </section>
  `,
  styles: [`
    .container{ max-width:1100px; margin:0 auto; padding:1rem }
    .tabs{ display:flex; gap:0.5rem; margin:0.5rem 0 1rem }
    .tab{ padding:0.5rem 0.8rem; border-radius:0.5rem; text-decoration:none; color:#6b7280 }
    .tab:hover{ background:#fff6f7; color:#ff4d6d }
  `]
})
export class MenuComponent {}
