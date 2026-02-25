import { CommonModule } from '@angular/common';
import { Component, OnInit} from '@angular/core';
import { map, Observable } from 'rxjs';
import { ProductsService } from '../../services/products/products.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-gestion-products',
  imports: [CommonModule,],
  templateUrl: './gestion-products.html',
  styleUrl: './gestion-products.scss',
})
export class GestionProducts implements OnInit{

   
        products$!: Observable<any[]>;
        constructor(private productsService:ProductsService, private router: Router) {}

        ngOnInit(): void {
          this.products$ = this.productsService.getAllProducts();
        }

        goToUpdate(id: number): void {
        this.router.navigate(['/products/update', id]);
      }

      // addProduct():void{
      //   this.router.navigate('add-products');
      // }

        deleteProduct(id: number) {
        
        
          Swal.fire({
            title: 'Are you sure?',
            text: 'This product will be permanently deleted!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Yes, delete it',
            cancelButtonText: 'Cancel'
          }).then((result) => {
        
            if (result.isConfirmed) {
        
              this.productsService.deleteProductById(id).subscribe({
                next: (res) => {
                  Swal.fire({
                    title: 'Deleted!',
                    text: res.message,
                    icon: 'success',
                    timer: 1500,
                    showConfirmButton: false
                  });
        
                  //Mettre à jour la liste localement
                  this.products$ = this.products$.pipe(
          map((products: any[]) =>
            products.filter(product =>
              product.id !== id || product.active === true
            )
          )
        );

                },
                error: (err) => {
                  Swal.fire({
                    title: 'Error',
                    text: err.error?.message,
                    icon: 'error'
                  });
                }
              });
        
            }
        
          });
        }

}
