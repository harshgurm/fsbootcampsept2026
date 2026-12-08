import { Component, inject } from '@angular/core';
import { EmployeeI } from '../interfaces/employee-i';
import { EmployeeService } from '../services/employee-service';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee',
  imports: [RouterLink],
  templateUrl: './employee.html',
  styleUrl: './employee.css',
})
export class Employee {
       route = inject(ActivatedRoute);
       employees: EmployeeI[] = [];
       employeeService = inject(EmployeeService);

        constructor() {
          this.employees = this.employeeService.getEmployees();
          this.route.params.subscribe((params) => {
            const employeeId = +params['id'];
            console.log('Employee ID from route:', employeeId);
            if (employeeId) {
              const employee = this.employees.find((e) => e.id === employeeId);
              if (employee) {
                this.employees = [employee];
              } else {
                this.employees = [];
              }
            } else {
              this.employees = this.employeeService.getEmployees();
            } 
          });
        }
}
