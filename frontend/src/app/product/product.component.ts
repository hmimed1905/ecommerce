
import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService, Product } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product = signal<Product | null>(null);
  selectedQuantity = signal<number>(1);
  isAdding = signal(false);

  ngOnInit() {
    const productId = this.route.snapshot.params['id'];
    this.productService.getProductById(+productId).subscribe(p => this.product.set(p));
  }

  addToCart() {
    const currentProduct = this.product();
    if (!currentProduct) return;

    this.isAdding.set(true);
    this.productService.addToCart(currentProduct.id, this.selectedQuantity()).subscribe({
      next: (count) => {
        alert("Added to cart!");
        this.cartService.updateCartItemCount(count);
        this.isAdding.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isAdding.set(false);
      }
    });
  }
}
