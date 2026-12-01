import { Component, inject } from '@angular/core';
import { EmployeeI } from '../interfaces/employee-i';
import { EmployeeService } from '../services/employee-service';

@Component({
  selector: 'app-employee',
  imports: [],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {

       employees: EmployeeI[] = [];
       employeeService = inject(EmployeeService);

        constructor() {
          this.employees = this.employeeService.getEmployees();
        }
}
