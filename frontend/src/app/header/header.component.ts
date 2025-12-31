
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { User, UserService } from '../services/user.service';
import { CartComponent } from '../cart/cart.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, CartComponent],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  authService = inject(AuthService);
  userService = inject(UserService);
  router = inject(Router);

  isLoggedIn = computed(() => this.authService.isAuthenticated());
  userDetails = signal<User | undefined>(undefined);

  ngOnInit() {
    const userId = localStorage.getItem('user_id');
    if (this.isLoggedIn() && userId) {
      this.fetchUserDetails(userId);
    }
  }

  private fetchUserDetails(userId: string) {
    this.userService.getUserDetails(userId).subscribe({
      next: (user) => this.userDetails.set(user),
      error: (err) => console.error('Failed to load user', err)
    });
  }

  logout() {
    this.authService.logout();
    this.userDetails.set(undefined);
    this.router.navigate(['/login']);
  }
}
