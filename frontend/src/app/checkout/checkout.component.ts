import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartItem, CartService } from '../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  private cartService = inject(CartService);

  cartItems = signal<any[]>([]);
  totalPrice = signal<number>(0);
  isLoading = signal(true);

  ngOnInit() {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      this.loadCart(+userId);
    }
  }

  loadCart(userId: number) {
    this.cartService.getCartItems(userId).subscribe({
      next: (cart: any) => {
        const items = cart.cart.cartItems.map((item: any) => ({
          productId: item.productId,
          productName: item.productName,
          price: item.price,
          quantity: item.quantity,
          subTotal: item.subTotal,
          imgUrl: item.product.imgUrl
        }));
        this.cartItems.set(items);
        this.totalPrice.set(cart.cart.totalPrice);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error fetching cart', err);
        this.isLoading.set(false);
      }
    });
  }

  removeCartItem(productId: number) {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      this.cartService.removeCartItem(+userId, productId).subscribe({
        next: () => {
          this.loadCart(+userId);
          this.cartService.refreshCartCount(+userId);
        }
      });
    }
  }
}
