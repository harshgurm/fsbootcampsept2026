import { Injectable } from '@angular/core';
import { EmployeeI } from '../interfaces/employee-i';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
   employees: EmployeeI[] = [
        {id: 1, name: 'John Doe', age: 20, role: 'Developer' },
        {id: 2, name: 'Jane Smith', age: 22, role: 'Teacher' },
        {id: 3, name: 'Michael Johnson', age: 21, role: 'Student' },
        {id: 4, name: 'Emily Davis', age: 19, role: 'Engineer' },
        {id: 5, name: 'William Brown', age: 23, role: 'Doctor' },
      ];

   getEmployees() {
      return this.employees;
   }   
}
