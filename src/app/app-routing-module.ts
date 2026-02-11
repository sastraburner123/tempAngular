import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetEmployee } from './get-employee/get-employee';
import { AddEmployee } from './add-employee/add-employee';

const routes: Routes = [
  {path:"getemp",
    component:GetEmployee
    
  },
    {path:"addemp",
    component:AddEmployee
    
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
