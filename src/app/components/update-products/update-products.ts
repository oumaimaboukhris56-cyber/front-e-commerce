import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductsService } from '../../services/products/products.service';
import { ActivatedRoute } from '@angular/router';
import { Category } from '../../common/category';
import { Observable } from 'rxjs';
import { CategorysService } from '../../services/categorys/categorys.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-products',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './update-products.html',
  styleUrl: './update-products.scss',
})
export class UpdateProducts implements OnInit{

    productsFormUpdate!: FormGroup;
    productId!: number;
    categories$!: Observable<any[]>;
    detailsProduct: any;
    constructor(private fb: FormBuilder,private productsService: ProductsService,private route: ActivatedRoute, private categorysService:CategorysService ) {}
    selectedFile!: File  ;

onFileSelected(event: any) {
  const file: File = event.target.files[0];
  if (file) {
    this.selectedFile = file;
    // this.addProductsForm.patchValue({ image: file });
  }
}
  ngOnInit(): void {

    // Récupérer l'id depuis l'URL
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.categories$ = this.categorysService.getAllCategorys();

    //Initialiser le formulaire (vide au début)
    this.productsFormUpdate = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price:[0, Validators.required],
      quantity: [0, Validators.required],
      stock: [0, Validators.required],
      category: [''],
    });

    // Récupérer le produit par id
    this.productsService.getProductById(this.productId).subscribe((res: any) => {
      console.log(res);
      this.detailsProduct=res.image;
      this.productsFormUpdate.patchValue({
        name: res.name,
        description: res.description,
        price: res.price,
        quantity: res.quantity,
        stock: res.stock,
category: res.category.id
      });
    });
  }

    onSubmit() {
      if (this.productsFormUpdate.valid) {
    const formData = new FormData();
    formData.append('name', this.productsFormUpdate.get('name')?.value);
    formData.append('description', this.productsFormUpdate.get('description')?.value);
    formData.append('price', this.productsFormUpdate.get('price')?.value);
    formData.append('quantity', this.productsFormUpdate.get('quantity')?.value);
    formData.append('stock', this.productsFormUpdate.get('stock')?.value);
    formData.append('category', this.productsFormUpdate.get('category')?.value);
    console.log("CATEGORY SENT => ", formData);

    if (this.selectedFile) {
  formData.append('imageFile', this.selectedFile);
}


    this.productsService
      .updateProduct(this.productId,formData)
      .subscribe((res: any) => {
        console.log(res);
      });
  }


    }
  
}
