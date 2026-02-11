import { Component } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { Employee } from '../employee';


 
@Component({

  selector: 'app-get-employee',

  standalone: false,

  templateUrl: './get-employee.html',

  styleUrl: './get-employee.css',

})

export class GetEmployee {

  employees:Employee[]=[];

  constructor(private service: EmployeeService){}

  ngOnInit():void{

    this.service.getEmployee().subscribe(

      data =>{

        this.employees = data;

      }

    );

  }
 
}

 