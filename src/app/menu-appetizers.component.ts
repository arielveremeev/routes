import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-appetizers',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="grid">
      <div class="item" *ngFor="let a of appetizers">
        <a [routerLink]="['/item', a.id]"><img [src]="a.img" [alt]="a.name"/></a>
        <div class="name">{{ a.name }}</div>
      </div>
    </div>
  `,
  styles: [`.grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:1rem } .item img{ width:100%; height:130px; object-fit:cover; border-radius:0.5rem } .name{ padding-top:0.5rem; font-weight:600 }`]
})
export class AppetizersComponent {
  appetizers = [
    { id: 1, name: 'Bruschetta', img: 'assets/menu/bruschetta.jpg' },
    { id: 2, name: 'Stuffed Mushrooms', img: 'assets/menu/mushrooms.jpg' }
  ];
}
