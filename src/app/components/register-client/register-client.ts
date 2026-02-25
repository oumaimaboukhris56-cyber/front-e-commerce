import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Vendeur } from '../../services/vendeur/vendeur';
import { ClientService } from '../../services/client/client.service';

@Component({
  selector: 'app-register-client',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-client.html',
  styleUrl: './register-client.scss',
})
export class RegisterClient {

  registerClientForm!: FormGroup;

  constructor(private fb: FormBuilder,private clientService: ClientService ) {}


}
