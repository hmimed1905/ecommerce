import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  isLoading = signal(false);

  register() {
    if (this.password() !== this.confirmPassword()) {
      alert("Passwords do not match");
      return;
    }

    this.isLoading.set(true);
    this.authService.register(this.email(), this.password()).subscribe({
      next: (response) => {
        alert("Registration successful!");
        this.router.navigate(['/login']);
      },
      error: (error) => {
        alert("Registration failed!");
        console.error(error);
        this.isLoading.set(false);
      }
    });
  }
}