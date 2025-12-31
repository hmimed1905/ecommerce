
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface CartItem {
  imgUrl: any;
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  subTotal: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);
  private baseApiUrl = 'http://localhost:8080/api/v1';
  
  // Global cart count signal
  itemCount = signal<number>(0);

  updateCartItemCount(count: number) {
    this.itemCount.set(count);
  }

  refreshCartCount(userId: number) {
    this.getCartItemsCount(userId).subscribe(count => this.itemCount.set(count));
  }

  getCartItemsCount(userId: number): Observable<number> {
    return this.http.get<number>(`${this.baseApiUrl}/cart/${userId}`);
  }

  getCartItems(userId: number): Observable<any> {
    return this.http.get<any>(`${this.baseApiUrl}/cart/${userId}`);
  }

  removeCartItem(userId: number, productId: number): Observable<CartItem[]> {
    return this.http.delete<CartItem[]>(`${this.baseApiUrl}/cart/${userId}/${productId}`);
  }
}
