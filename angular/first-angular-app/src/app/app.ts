import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Customer } from './customer/customer';
import { Student } from './student/student';
import { FormsModule } from '@angular/forms';
import { Employee } from './employee/employee';
import { ReactiveForms } from './reactive-forms/reactive-forms';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Customer, Student, FormsModule, Employee, ReactiveForms, Navbar],
  templateUrl:'./app.html',
  styleUrl: './app.css'
})

export class App {

  protected projectName = 'Angular 17';

  imgUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';

  showStyle = true;

  cssVariable = 'bgred';

  firstName = "";

  count = signal(0);

  updateCount() {
    this.count.update((currentCount) => currentCount + 1);
  }

  changeProjectName() {
    // console.log('Changing project name...');
    // this.projectName = 'New Project Name';
    console.log('Value updated to', this.projectName)
  }


}
