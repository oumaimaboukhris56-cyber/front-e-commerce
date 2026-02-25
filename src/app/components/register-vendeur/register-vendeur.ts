import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vendeur } from '../../services/vendeur/vendeur';

@Component({
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-vendeur.html',
  styleUrl: './register-vendeur.scss',
})
export class RegisterVendeur implements OnInit{

  registerVendeurForm!: FormGroup;

  constructor(private fb: FormBuilder,private vendeurService:Vendeur ) {}

  ngOnInit(): void {
    this.registerVendeurForm = this.fb.group({
      fullName:['', Validators.required],
      email:['', [Validators.required,Validators.email]],
      birthDate:['', Validators.required],
      userName:['', Validators.required],
      password:['', Validators.required],
      phone:['', [Validators.required, Validators.minLength(12), Validators.maxLength(12)]],
      companyName:['', Validators.required],

    });
  }

    onSubmit() {
    if (this.registerVendeurForm.valid) {
      const payload = this.registerVendeurForm.value;
      
      this.vendeurService.registerVendeur(payload).subscribe((res:any)=>{
        console.log('test');
        console.log(res);
      })
    }
  }
}
