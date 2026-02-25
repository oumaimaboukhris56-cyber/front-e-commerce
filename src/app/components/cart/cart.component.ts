import { Component } from '@angular/core';
import { CartService } from '../../services/cart/cart-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'cart',
  standalone: true,
  imports: [RouterModule],
  template: `
      <div class="cart-area">
      <a
        routerLink="/carts"
        class="text-decoration-none text-dark position-relative"
      >
        <div class="total">
          {{ total }} TND
          <span>{{ numberOfItems }}</span>
        </div>

        <i class="bi bi-cart fs-4" aria-hidden="true"></i>
      </a>
    </div>
  `,
  styleUrl: './cart.component.scss'
})
export class CartComponent {

      cartItems: any[] = [];
   numberOfItems!:number;
      total: number = 0;
      livraison : number = 8;
      constructor(private cartService: CartService) {}
  
      ngOnInit(): void {
        this.cartItems = this.cartService.getCart();
        this.numberOfItems = this.cartItems.length;
        this.calculateTotal();
      }
  
      calculateTotal(): void {
      this.total = this.cartItems.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
      );
      this.total=this.total+ this.livraison;
      }
}
