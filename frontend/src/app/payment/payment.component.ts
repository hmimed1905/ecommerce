import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { loadStripe, Stripe, StripeCardElement } from '@stripe/stripe-js';
import { PaymentService } from '../services/payment.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  private paymentService = inject(PaymentService);
  private router = inject(Router);

  stripe: Stripe | null = null;
  card: StripeCardElement | null = null;
  isProcessing = signal(false);

  async ngOnInit() {
    this.stripe = await loadStripe('pk_test_51NiZKsLtTFoBOb8wFWpjprx5p0Wa26RUc0qGXK5HKZNSUrdPzIDPQSQadSoQkdQ8CgED8arZIAuygiiRmTiWeJ0q00PF5pum1G');

    if (this.stripe) {
      const elements = this.stripe.elements();
      this.card = elements.create('card', {
        style: {
          base: {
            fontSize: '16px',
            color: '#32325d',
            fontFamily: '"Inter", sans-serif',
          }
        }
      });
      this.card.mount('#card-element');
    }
  }

  async onSubmit() {
    if (this.stripe && this.card) {
      this.isProcessing.set(true);
      const { paymentMethod, error } = await this.stripe.createPaymentMethod({
        type: 'card',
        card: this.card,
      });

      if (error) {
        console.error(error);
        alert(error.message);
        this.isProcessing.set(false);
      } else if (paymentMethod) {
        const userId = localStorage.getItem('user_id');
        const access_token = localStorage.getItem('access_token');

        if (userId && access_token) {
          this.paymentService.checkout(userId, access_token, paymentMethod.id).subscribe({
            next: (response) => {
              alert("Payment successful!");
              this.router.navigate(['/order']);
            },
            error: (error) => {
              console.error(error);
              this.isProcessing.set(false);
            }
          });
        }
      }
    }
  }
}