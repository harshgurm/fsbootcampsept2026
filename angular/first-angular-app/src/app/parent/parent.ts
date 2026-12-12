import { Component, inject} from '@angular/core';
import { Child } from '../child/child';
import { StudentService } from '../student-service'
import { StudentInterface } from '../student-i';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parent',
  imports: [Child, FormsModule],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
  providers: [StudentService],
})
export class Parent {
  name: string = 'Parent Component';

  studentService = inject(StudentService);

  students: StudentInterface[] = this.studentService.getStudents();

  getChildData(name:string){
    this.name = name;
  }

}
