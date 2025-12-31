
import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);

  // Directly consume the service signal
  count = computed(() => this.cartService.itemCount());

  // Add this new property that the template expects
  numberOfItemsInCart = computed(() => this.cartService.itemCount());

  ngOnInit() {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      this.cartService.refreshCartCount(+userId);
    }
  }
}
