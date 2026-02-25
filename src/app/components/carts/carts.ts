import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart/cart-service';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-carts',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './carts.html',
  styleUrl: './carts.scss',
})
export class Carts implements OnInit{

    cartItems: any[] = [];
    sousTotal : number = 0;
    total: number = 0;
    livraison : number = 8;
    quantity : number=1;
    constructor(private cartService: CartService) {}

    ngOnInit(): void {
      this.cartItems = this.cartService.getCart();
      this.calculateSousTotal();
      this.calculateTotal();
    }

    calculateSousTotal(): void {
    this.sousTotal = this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    }

    calculateTotal(): void {
    this.total = this.cartItems.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    this.total = this.total + this.livraison
    console.log(this.total);
    }

 add(item: any) {
  item.quantity = this.cartService.increase(item);
  this.calculateSousTotal();
  this.calculateTotal();
}

decrease(item: any) {
  item.quantity = this.cartService.decrease(item);
  this.calculateSousTotal();
  this.calculateTotal();
}

loadCart():void{
  this.cartItems = this.cartService.getCart(); // ✅ affectation
}
removeFromCart(id:number):void{
  this.cartService.removeFromCart(id);
  this.loadCart();
   this.calculateSousTotal();
  this.calculateTotal();
}

}
