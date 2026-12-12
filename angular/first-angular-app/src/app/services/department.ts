import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Department {

  // constructor(private http: HttpClient) {}

  http:HttpClient = inject(HttpClient);

  getDepartments() {
    return this.http.get('http://localhost:3000/departments');
  }
}
