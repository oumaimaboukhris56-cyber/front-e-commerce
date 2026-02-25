import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductsService } from '../../services/products/products.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../common/product';
import { CartService } from '../../services/cart/cart-service';

@Component({
  selector: 'app-list-products',
  imports: [CommonModule],
  templateUrl: './list-products.html',
  styleUrl: './list-products.scss',
})
export class ListProducts implements OnInit{

        products$!: Observable<any[]>;
        constructor(private productsService:ProductsService, private router: Router, private cartService: CartService) {}

        ngOnInit(): void {
          this.products$ = this.productsService.getAllProducts();
        }
        addToCart(product: any){
          console.log(product);
          this.cartService.addToCart(product);
        }
        voirDetails(id:number){

        }
}
