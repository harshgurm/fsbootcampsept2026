import { Injectable } from '@angular/core';
import { EmployeeI } from '../interfaces/employee-i';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
   employees: EmployeeI[] = [
        { name: 'John Doe', age: 20, role: 'Developer' },
        { name: 'Jane Smith', age: 22, role: 'Teacher' },
        { name: 'Michael Johnson', age: 21, role: 'Student' },
        { name: 'Emily Davis', age: 19, role: 'Engineer' },
        { name: 'William Brown', age: 23, role: 'Doctor' },
      ];

   getEmployees() {
      return this.employees;
   }   
}
