import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  EMPURI="http://localhost:8080/api/v/employee";
  constructor(private http:HttpClient) {}
  getEmployee()
  {return this.http.get<Employee[]>(this.EMPURI);}
  addEmployee(empl :Employee)
  {return this.http.post<Employee>(this.EMPURI,empl);}
}
