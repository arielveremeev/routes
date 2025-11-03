import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-desserts',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="grid">
      <div class="item" *ngFor="let d of desserts">
        <a [routerLink]="['/item', d.id]"><img [src]="d.img" [alt]="d.name"/></a>
        <div class="name">{{ d.name }}</div>
      </div>
    </div>
  `,
  styles: [`.grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:1rem } .item img{ width:100%; height:130px; object-fit:cover; border-radius:0.5rem } .name{ padding-top:0.5rem; font-weight:600 }`]
})
export class DessertsComponent {
  desserts = [
    { id: 6, name: 'Chocolate Lava Cake', img: 'assets/menu/lava-cake.jpg' }
  ];
}
