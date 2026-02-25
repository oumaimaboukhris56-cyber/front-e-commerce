import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Vendeur } from '../../../services/vendeur/vendeur';
import { CommonModule } from '@angular/common';
import { User } from '../../../services/user/user';
import { TokenService } from '../../../services/token/token.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder,private loginService:User, private tokenService: TokenService, private router:Router ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username:['', Validators.required],
      password:['', Validators.required],

    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const payload = this.loginForm.value;
      
      this.loginService.login(payload).subscribe((res:any)=>{
        console.log(res);
        this.tokenService.storeToken(res.jwt);
      })
      this.router.navigate(['/all-products']);
    }
  }
}
