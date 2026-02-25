import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, Validators,FormBuilder, FormGroup} from '@angular/forms';
import { CategorysService } from '../../services/categorys/categorys.service';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-update-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './update-category.component.html',
  styleUrl: './update-category.component.scss'
})
export class UpdateCategoryComponent implements OnInit{

    categoryFormUpdate!: FormGroup;
    categoryId!: number;
  
    constructor(private fb: FormBuilder,private categorysService:CategorysService,private route: ActivatedRoute, ) {}
  
  ngOnInit(): void {

    // Récupérer l'id depuis l'URL
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));

    //Initialiser le formulaire (vide au début)
    this.categoryFormUpdate = this.fb.group({
      categoryName: ['', Validators.required],
      categoryDescription: ['', Validators.required]
    });

    // Récupérer la catégorie par id
    this.categorysService.getCategoryById(this.categoryId).subscribe((res: any) => {
      this.categoryFormUpdate.patchValue({
        categoryName: res.categoryName,
        categoryDescription: res.categoryDescription
      });
    });
  }
  
    onSubmit() {
      if (this.categoryFormUpdate.valid) {
        const payload = this.categoryFormUpdate.value;
        
        this.categorysService.updateCategory(this.categoryId, payload).subscribe((res:any)=>{
          console.log(res);
        })
      }
    }

}
