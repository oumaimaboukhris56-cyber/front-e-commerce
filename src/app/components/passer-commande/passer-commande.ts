import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TokenService } from '../../services/token/token.service';
import { User } from '../../services/user/user';
import { Observable } from 'rxjs';
import { Route, Router, RouterModule } from '@angular/router';
import { CartService } from '../../services/cart/cart-service';
import { OrderService } from '../../services/order/order-service';
import { ReactiveFormsModule,FormBuilder, FormGroup, Validators} from '@angular/forms';

@Component({
  selector: 'app-passer-commande',
  imports: [CommonModule,RouterModule],
  templateUrl: './passer-commande.html',
  styleUrl: './passer-commande.scss',
})
export class PasserCommande implements OnInit{

  user$!: Observable<any>;
  private storageKey = 'auth_token';
  productsID: number[] = [];
  quantityId: number[] = [];
  cartItems: any[] = [];
  total: number = 0;
  livraison : number = 8;
  
  constructor(private tokenService:TokenService, private userService:User, private router:Router, private cartService:CartService, private orderService:OrderService) {}
  
  ngOnInit(): void {
    this.chercherUser();
    this.cartItems= this.cartService.getCart();
    this.calculateTotal();
   
 
  }

    calculateTotal(): void {
    this.total = this.cartItems.reduce(
      (sum, item) => sum + (item.price * item.quantity),
      0
    );
    this.total = this.total + this.livraison
    console.log(this.total);
    }

  chercherUser(){
    const token = localStorage.getItem(this.storageKey);
    if(token){
    const userName = this.tokenService.extractUsername();
      this.user$ = this.userService.getUserByUserName(userName);
    }else{
      this.router.navigate(['/login'])
    }
  }

  onSubmit(){
     for (const item of this.cartItems) {
      this.productsID.push(item.id);
      this.quantityId.push(item.quantity);
    }
    
    

  // récupérer clientId (exemple depuis user$)
  this.user$.subscribe(user => {
  console.log(user.id_user)
    const clientId = user.id_user;

      const orderRequest = {
    productIds: this.productsID,
    quantities: this.quantityId,
    status: 'PENDING', // ⚠️ doit correspondre à ton enum backend
    adresse_livraison: user.address
  };

    this.orderService
      .addOrderByIdClientAndIdProducts(clientId, orderRequest)
      .subscribe((res: any) => {
        console.log(res);
      });

  });

  }
}
