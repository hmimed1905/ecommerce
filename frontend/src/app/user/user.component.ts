import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserDto, UserService } from '../services/user.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit {
  private userService = inject(UserService);
  private authService = inject(AuthService);
  private router = inject(Router);

  userDetails: any = {};

  ngOnInit(): void {
    const userId = localStorage.getItem('user_id');

    if (userId) {
      const userIdNumber = +userId;

      this.userService.getUserDetails(userIdNumber.toString()).subscribe({
        next: (response: any) => {
          console.log('User details:', response);
          this.userDetails = response;
        },
        error: (error: any) => {
          console.error('Error fetching user details:', error);
        }
      });
    }
  }

  updateAccount(): void {
    this.updateUser();
  }

  updateUser(): void {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      const userDto: UserDto = {
        email: this.userDetails.email,
        password: this.userDetails.newPassword || undefined,
      };

      this.userService.updateUser(userId, userDto).subscribe({
        next: (response: any) => {
          console.log('User updated:', response);
          this.userDetails.email = response.email;
          this.userDetails.newPassword = '';
          alert('Your account has been updated successfully! Please relogin.');

          // Fix: Property 'loggedIn' does not exist on AuthService. Use logout() to clear session.
          this.authService.logout();
          this.router.navigate(['/login']);
        },
        error: (error: any) => {
          console.error('Error updating user:', error);
        }
      });
    }
  }
}
