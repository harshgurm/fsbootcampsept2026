import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Department {

  // constructor(private http: HttpClient) {}

  http:HttpClient = inject(HttpClient);

  getDepartments() {
    return this.http.get<any[]>('http://localhost:3000/departments');
  }

  deleteDepartments(id: number) {
    return this.http.delete<any>(`http://localhost:3000/departments/${id}`);
  }

   updateDepartments(id: number, data: any) {
    return this.http.put<any>(`http://localhost:3000/departments/${id}`, data);
  }
}
