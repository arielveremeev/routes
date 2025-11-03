import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface MenuItem { id: number; name: string; price: string; img: string; desc: string }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  items: MenuItem[] = [
    { id: 1, name: 'Margherita Pizza', price: '$9.50', img: 'assets/menu/margherita.svg', desc: 'Classic pizza with fresh tomatoes, mozzarella and basil.' },
    { id: 2, name: 'Truffle Pasta', price: '$14.00', img: 'assets/menu/truffle.svg', desc: 'Creamy pasta tossed with black truffle and parmesan.' },
    { id: 3, name: 'Chocolate Lava Cake', price: '$6.00', img: 'assets/menu/lava.svg', desc: 'Warm chocolate cake with a gooey center.' }
  ];
}
