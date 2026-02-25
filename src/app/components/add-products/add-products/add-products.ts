import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductsService } from '../../../services/products/products.service';
import { CategorysService } from '../../../services/categorys/categorys.service';
import { TokenService } from '../../../services/token/token.service';
import { User } from '../../../services/user/user';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-products',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-products.html',
  styleUrl: './add-products.scss',
})
export class AddProducts implements OnInit{

    addProductsForm!: FormGroup;
    // categories: any[] = [];
    categories$!: Observable<any[]>;

    token:string|null = null;
    userName : string = '';
    connected_user:any;

  constructor(private fb: FormBuilder,private productsService:ProductsService, private categorysService: CategorysService, private tokenService:TokenService, private userService: User ) {}

  selectedFile!: File  ;

onFileSelected(event: any) {
  const file: File = event.target.files[0];
  if (file) {
    this.selectedFile = file;
    // this.addProductsForm.patchValue({ image: file });
  }
}

    ngOnInit(): void {

      // this.categorysService.getAllCategorys().subscribe((res: any[]) => {
      //   this.categories = res;
      //   console.log(this.categories)
      //   });

        this.categories$ = this.categorysService.getAllCategorys();

      this.token = this.tokenService.getToken();
      this.userName = this.tokenService.extractUsername();

      this.userService.getUserByUserName(this.userName).subscribe((res:any)=>{
        this.connected_user= res.id_user
        console.log(res);
        console.log(res.id_user);
      })

    this.addProductsForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price:[0, Validators.required],
      quantity: [0, Validators.required],
      stock: [0, Validators.required],
      category: [''],
    });
  }

  onSubmit() {
  if (this.addProductsForm.valid) {
    const formData = new FormData();

    formData.append('name', this.addProductsForm.get('name')?.value);
    formData.append('description', this.addProductsForm.get('description')?.value);
    formData.append('price', this.addProductsForm.get('price')?.value);
    formData.append('quantity', this.addProductsForm.get('quantity')?.value);
    formData.append('stock', this.addProductsForm.get('stock')?.value);
    formData.append('category', this.addProductsForm.get('category')?.value);
    //if (this.selectedFile) {
      formData.append('imageFile', this.selectedFile);
    //}

    this.productsService
      .addProductByCategoryAndIdVendeur(this.addProductsForm.get('category')?.value,this.connected_user,formData)
      .subscribe((res: any) => {
        console.log(res);
      });
  }
}


  //   onSubmit() {
  //   if (this.addProductsForm.valid) {
  //     const payload = this.addProductsForm.value;
  //     console.log(payload);
  //     this.productsService.addProductByCategoryAndIdVendeur(this.addProductsForm.get('category')?.value,this.connected_user,payload).subscribe((res:any)=>{
  //       console.log(res);
  //     })
  //   }
  // }
}
