import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section class="container">
      <h2>About</h2>
      <p>Simple restaurant demo app built to demonstrate Angular routing, nested routes and parameterized routes.</p>
    </section>
  `,
  styles: [`.container{ max-width:900px; margin:0 auto; padding:1rem }`]
})
export class AboutComponent {}
