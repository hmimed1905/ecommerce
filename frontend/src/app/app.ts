
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main class="min-vh-100">
      <router-outlet></router-outlet>
    </main>
    <footer class="bg-dark text-white py-4 text-center mt-auto">
      <p class="mb-0">&copy; 2025 AnguReact Modern Shop. Built with Angular 21 Signals.</p>
    </footer>
  `
})
export class App {
  title = signal('myfront');
}
