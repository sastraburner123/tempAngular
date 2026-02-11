import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee-service';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  standalone: false,
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css',
})
export class AddEmployee {
  employee : Employee={
      empId:0,
  empname:"",
  job:"",
  salary:0,
  doj:new Date()
  }
  constructor (private service:EmployeeService,private router :Router){}
addEmployee()
{
  this.service.addEmployee(this.employee).subscribe(
    {
      next : ()=>{
        console.log("employee added");
        this.router.navigate(['/getemp'])

      }
    }
  );
}
}
