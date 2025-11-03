import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-mains',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="grid">
      <div class="item" *ngFor="let m of mains">
        <a [routerLink]="['/item', m.id]"><img [src]="m.img" [alt]="m.name"/></a>
        <div class="name">{{ m.name }}</div>
      </div>
    </div>
  `,
  styles: [`.grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:1rem } .item img{ width:100%; height:130px; object-fit:cover; border-radius:0.5rem } .name{ padding-top:0.5rem; font-weight:600 }`]
})
export class MainsComponent {
  mains = [
    { id: 3, name: 'Grilled Salmon', img: 'assets/menu/salmon.jpg' },
    { id: 4, name: 'Truffle Pasta', img: 'assets/menu/truffle-pasta.jpg' },
    { id: 5, name: 'Margherita Pizza', img: 'assets/menu/margherita-pizza.jpg' }
  ];
}
