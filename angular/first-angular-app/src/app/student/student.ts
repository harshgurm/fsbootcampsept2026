import { Component } from '@angular/core';
import { StudentInterface } from '../student-i';
import { StudentService } from '../student-service';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {

    constructor(private studentService: StudentService) { 
      this.students = studentService.getStudents();
    }
    
   students: StudentInterface[] = [];
}
