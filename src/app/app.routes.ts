import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { MenuComponent } from './menu.component';
import { AppetizersComponent } from './menu-appetizers.component';
import { MainsComponent } from './menu-mains.component';
import { DessertsComponent } from './menu-desserts.component';
import { ItemDetailComponent } from './item-detail.component';
import { AboutComponent } from './about.component';


export const routes: Routes = [
	{
		path: '',
		component: MenuComponent,
		children: [
			{ path: 'appetizers', component: AppetizersComponent },
			{ path: 'main-courses', component: MainsComponent },
			{ path: 'desserts', component: DessertsComponent },
			{ path: '', redirectTo: 'appetizers', pathMatch: 'full' }
		]
	},
	{ path: 'item/:id', component: ItemDetailComponent },
	{ path: '**', redirectTo: '' }
];
