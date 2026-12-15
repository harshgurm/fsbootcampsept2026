import { Component, inject, signal } from '@angular/core';
import { Department } from '../services/department';
import { CommonModule } from '@angular/common';
import { catchError, Observable } from 'rxjs';
import { AsyncPipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-departments',
  imports: [CommonModule, AsyncPipe, JsonPipe],
  templateUrl: './departments.html',
  styleUrl: './departments.css',
})
export class Departments {
  departmentService: Department = inject(Department);

  departments = signal<any[]>([]);

  ngOnInit() {
    console.log('Departments component initialized');
    this.fetchDepartments();
  }

  fetchDepartments() {
    this.departmentService.getDepartments().subscribe({
      next: (data) => (console.log(data), this.departments.set(data)),
      error: (e) => console.error(e),
      complete: () => console.info('complete'),
    });
  }

  deleteDepartment(id: number) {
    this.departmentService.deleteDepartments(id).subscribe({
      next: (data) => {
        console.log('Department deleted:', data);
        // Refresh the departments list after deletion
        this.fetchDepartments();
      },
      error: (e) => console.error('Error deleting department:', e),
      complete: () => console.info('Delete operation complete'),
    });
  }

  updateDept(id:number, data: any) {
    this.departmentService.updateDepartments(id, data).subscribe({
      next: (data) => {
        console.log('Department updated:', data);
        // Refresh the departments list after update
        this.fetchDepartments();
      },
      error: (e) => console.error('Error updating department:', e),
      complete: () => console.info('Update operation complete'),
    });
  }

  // departments$ = this.departmentService.getDepartments().pipe(
  //   catchError((error) => {
  //     console.error('Error fetching departments:', error);
  //     return new Observable<any[]>(); // Return an empty observable on error
  //   })
  // )

  // deleteDepartment(id: number) {
  //   this.departmentService.deleteEmployee(id).subscribe({
  //     next: (data) => {
  //       console.log('Department deleted:', data);
  //       // Optionally, you can refresh the departments list after deletion
  //       this.departments$ = this.departmentService.getDepartments().pipe(
  //         catchError((error) => {
  //           console.error('Error fetching departments:', error);
  //           return new Observable<any[]>(); // Return an empty observable on error
  //         })
  //       );
  //     },
  //     error: (e) => console.error('Error deleting department:', e),
  //     complete: () => console.info('Delete operation complete'),
  //   });
  // }
}
