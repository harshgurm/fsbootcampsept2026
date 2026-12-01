import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Customer } from './customer/customer';
import { Student } from './student/student';
import { FormsModule } from '@angular/forms';
import { Employee } from './employee/employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Customer, Student, FormsModule, Employee],
  templateUrl:'./app.html',
  styleUrl: './app.css'
})

export class App {

  protected projectName = 'Angular 17';

  imgUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';

  showStyle = true;

  cssVariable = 'bgred';

  firstName = "";

  changeProjectName() {
    // console.log('Changing project name...');
    // this.projectName = 'New Project Name';
    console.log('Value updated to', this.projectName)
  }


}
