import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imgUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/v1/products';

  // State using Signals
  private readonly productsSignal = signal<Product[]>([]);
  readonly products = this.productsSignal.asReadonly();

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/all`).pipe(
      tap(products => this.productsSignal.set(products)),
      catchError(error => {
        console.error('Error fetching products:', error);
        return of([]);
      })
    );
  }

  getProductById(productId: number): Observable<Product | null> {
    return this.http.get<Product>(`${this.apiUrl}/${productId}`).pipe(
      catchError(error => {
        console.error(`Error fetching product ${productId}:`, error);
        return of(null);
      })
    );
  }

  addToCart(productId: number, quantity: number): Observable<number> {
    const userId = localStorage.getItem('user_id');
    if (!userId) throw new Error('User ID not found');

    return this.http.post<number>(
      `http://localhost:8080/api/v1/cart/${userId}/${productId}/${quantity}`,
      {}
    );
  }
}