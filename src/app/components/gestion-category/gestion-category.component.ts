import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategorysService } from '../../services/categorys/categorys.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { firstValueFrom, map, Observable } from 'rxjs';

@Component({
  selector: 'app-gestion-category',
  standalone: true,
  imports: [CommonModule ],
  templateUrl: './gestion-category.component.html',
  styleUrl: './gestion-category.component.scss'
})
export class GestionCategoryComponent implements OnInit{

  

        // categories: any[] = []; 
        categories$!: Observable<any[]>;
        constructor(private categorysService:CategorysService,private router: Router ) {}

          ngOnInit(): void {
    //this.loadCategories();
                this.categories$ = this.categorysService.getAllCategorys();

  }

  loadCategories(): void {
    // this.categorysService.getAllCategorys().subscribe({
    //   next: (res: any) => {
    //     this.categories = res;
    //     console.log('cat', this.categories);
    //   },
    //   error: (err) => console.error(err),
    // });

  }
  trackById(index: number, item: any): number {
    return item.id;
  }

        // ngOnInit(): void { 
        //   console.log('Component loaded');
        //   this.loadCategories(); 
        //    }

        // loadCategories(): void { 
        //   this.categorysService.getAllCategorys().subscribe((res: any) => { 
        //   this.categories = res; 
        // console.log('cat', this.categories);}); }



    //     categories: any[] = [];
       
      
    //     constructor(private categorysService:CategorysService,private router: Router ) {}
      
    //  async ngOnInit(): Promise<void> {
    //     await this.loadCategories();
    //     // Ici, this.categories est déjà rempli
    //     console.log('Categories dans ngOnInit :', this.categories);
    //   }

    //   async loadCategories(): Promise<void> {
    //     try {
    //       this.categories = await firstValueFrom(this.categorysService.getAllCategorys());
    //       console.log('Catégories chargées :', this.categories);
    //     } catch (error) {
    //       console.error('Erreur lors du chargement des catégories', error);
    //   }
    //   }

      goToUpdate(id: number): void {
        this.router.navigate(['/categories/update', id]);
      }

      deleteCategory(id: number) {


  Swal.fire({
    title: 'Are you sure?',
    text: 'This category will be permanently deleted!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Yes, delete it',
    cancelButtonText: 'Cancel'
  }).then((result) => {

    if (result.isConfirmed) {

      this.categorysService.deleteCategory(id).subscribe({
        next: (res) => {
          Swal.fire({
            title: 'Deleted!',
            text: res.message,
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
          });

          //Mettre à jour la liste localement
          this.categories$ = this.categories$.pipe(
  map((categories: any[]) =>
    categories.filter(category =>
      category.id !== id || category.active === true
    )
  )
);
      // this.categories$ = this.categories$.filter(
      //   (category:any) => category.id !== id || category.active === true
      // );

          //this.loadCategories();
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
