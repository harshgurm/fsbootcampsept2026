import { Injectable } from '@angular/core';
import { StudentInterface } from './student-i';

@Injectable({
  providedIn: 'root',
})
export class StudentService {

     students: StudentInterface[] = [
      { name: 'John Doe', age: 20, major: 'Computer Science' },
      { name: 'Jane Smith', age: 22, major: 'Mathematics' },
      { name: 'Michael Johnson', age: 21, major: 'Physics' },
      { name: 'Emily Davis', age: 19, major: 'Biology' },
      { name: 'William Brown', age: 23, major: 'Chemistry' },
    ];

    getStudents(): StudentInterface[] {
      return this.students;
    }
}
