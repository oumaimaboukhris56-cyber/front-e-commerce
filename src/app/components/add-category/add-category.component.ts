import { CommonModule } from '@angular/common';
import { Component,OnInit  } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategorysService } from '../../services/categorys/categorys.service';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.scss'
})
export class AddCategoryComponent implements OnInit{

  categoryForm!: FormGroup;

  constructor(private fb: FormBuilder,private categorysService:CategorysService ) {}

  ngOnInit(): void {
    this.categoryForm = this.fb.group({
      categoryName: ['', Validators.required],
      categoryDescription: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.categoryForm.valid) {
      const payload = this.categoryForm.value;
      
      this.categorysService.addCategory(payload).subscribe((res:any)=>{
        console.log(res);
      })
    }
  }

}
