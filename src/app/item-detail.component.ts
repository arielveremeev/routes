import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="container detail">
      <button routerLink="/" class="back">← Back</button>
      <div *ngIf="item; else notfound" class="wrap">
        <img [src]="item.img" [alt]="item.name"/>
        <div class="info">
          <h2>{{ item.name }}</h2>
          <p class="price">{{ item.price }}</p>
          <p>{{ item.desc }}</p>
        </div>
      </div>
      <ng-template #notfound><p>Item not found.</p></ng-template>
    </section>
  `,
  styles: [`.container{ max-width:900px; margin:0 auto; padding:1rem } .wrap{ display:flex; gap:1rem; align-items:flex-start } img{ width:340px; height:220px; object-fit:cover; border-radius:0.6rem } .info h2{ margin:0 } .price{ color:#ef4444; font-weight:700 } .back{ background:none; border:0; color:#6b7280; margin-bottom:0.5rem; cursor:pointer }`]
})
export class ItemDetailComponent {
  item: any | undefined;
  items = [
    { id: 1, name: 'Bruschetta', price: '$7.50', img: 'assets/menu/bruschetta.jpg', desc: 'Toasted bread topped with fresh tomatoes, basil, and olive oil.' },
    { id: 2, name: 'Stuffed Mushrooms', price: '$8.50', img: 'assets/menu/mushrooms.jpg', desc: 'Button mushrooms stuffed with herbs, cheese, and breadcrumbs.' },
    { id: 3, name: 'Grilled Salmon', price: '$18.00', img: 'assets/menu/salmon.jpg', desc: 'Fresh Atlantic salmon grilled to perfection with lemon and herbs.' },
    { id: 4, name: 'Truffle Pasta', price: '$14.00', img: 'assets/menu/truffle-pasta.jpg', desc: 'Creamy pasta tossed with black truffle and parmesan cheese.' },
    { id: 5, name: 'Margherita Pizza', price: '$12.00', img: 'assets/menu/margherita-pizza.jpg', desc: 'Classic pizza with fresh tomatoes, mozzarella and basil.' },
    { id: 6, name: 'Chocolate Lava Cake', price: '$6.50', img: 'assets/menu/lava-cake.jpg', desc: 'Warm chocolate cake with a molten chocolate center.' }
  ];

  constructor(route: ActivatedRoute) {
    const id = Number(route.snapshot.paramMap.get('id'));
    this.item = this.items.find(i => i.id === id);
  }
}
