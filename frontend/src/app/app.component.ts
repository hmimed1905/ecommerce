import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main class="min-vh-100 pt-4">
      <router-outlet></router-outlet>
    </main>
    <footer class="bg-dark text-white py-5 text-center mt-auto border-top border-slate-800">
      <div class="container">
        <h5 class="fw-bold mb-3">AnguReact Shop</h5>
        <p class="text-muted mb-0">&copy; 2025 Modern E-Commerce Platform. Built with Angular 21 Signals.</p>
      </div>
    </footer>
  `
})
export class AppComponent {
  title = signal('myfront');
}