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

  deleteEmployee(id: number) {
    return this.http.delete<any>(`http://localhost:3000/departments/${id}`);
  }
}
