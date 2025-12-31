import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  private orderService = inject(OrderService);

  orders = signal<any[]>([]);
  isLoading = signal(true);

  ngOnInit() {
    const userId = localStorage.getItem('user_id');
    const access_token = localStorage.getItem('access_token');

    if (userId && access_token) {
      this.orderService.getOrdersByUserId(userId, access_token).subscribe({
        next: (response) => {
          this.orders.set(response as any[]);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error(error);
          this.isLoading.set(false);
        }
      });
    } else {
      this.isLoading.set(false);
    }
  }
}