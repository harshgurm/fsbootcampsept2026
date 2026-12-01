import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-customer',
  imports: [FormsModule, JsonPipe],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})

export class Customer {
   
  customer = {
    name: '',
    email: '',
    phone: ''
  };

    submitForm() {
      console.log('Form submitted:', this.customer);
    }

  }