import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { customPasswordValidator } from '../custom-password-validation';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.css',
})
export class ReactiveForms {
  // loginForm = new FormGroup({
  //   username: new FormControl('', [Validators.required, Validators.minLength(3)]),
  //   password: new FormControl('', [Validators.required]),
  //   confirmPassword: new FormControl('confirmPassword'),
  // });

  formbuilder = inject(FormBuilder);

  loginForm = this.formbuilder.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    password: ['',[Validators.required, customPasswordValidator]],
  });

  submitForm(formData: any) {
    console.log('Form submitted:', formData);
  }
}
