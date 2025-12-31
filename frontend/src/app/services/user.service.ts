import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface UserDto {
  email: string;
  password?: string; // Made optional to match your component usage
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/v1/user';

  /**
   * Creates HTTP headers with authorization token
   */
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  /**
   * Gets user details by ID
   */
  getUserDetails(userId: string): Observable<User> {
    const headers = this.getHeaders();
    const url = `${this.baseUrl}/${userId}`;
    return this.http.get<User>(url, { headers });
  }

  /**
   * Updates user information
   */
  updateUser(userId: string, userDto: UserDto): Observable<User> {
    const headers = this.getHeaders();
    const url = `${this.baseUrl}/update/${userId}`;
    return this.http.put<User>(url, userDto, { headers });
  }

  /**
   * Alternative method using fetch API (optional)
   */
  async getUserDetailsAsync(userId: string): Promise<User> {
    const token = localStorage.getItem('access_token');
    const response = await fetch(`${this.baseUrl}/${userId}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }
}
