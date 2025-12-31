
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = signal('');
  password = signal('');
  isLoading = signal(false);

  login() {
    this.isLoading.set(true);
    this.authService.login(this.email(), this.password()).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: () => {
        alert("Invalid credentials. Please try again.");
        this.isLoading.set(false);
      }
    });
  }
}
