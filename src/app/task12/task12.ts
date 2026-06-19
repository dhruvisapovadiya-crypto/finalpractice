import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task12',
  standalone: true,
  imports: [FormsModule,UpperCasePipe],
  templateUrl: './task12.html',
  styleUrl: './task12.css',
})
export class Task12 {
  name = '';
  email = '';
  department = '';

  employees = [
    {
      id: 1,
      name: 'Dhruvi',
      email: 'dhruvi5@gmail.com',
      department: 'IT'
    },
    {
      id: 2,
      name: 'Jay',
      email: 'jay@gmail.com',
      department: 'Finance'
    },
    {
      id: 3,
      name: 'Riya',
      email: 'riya35@gmail.com',
      department: 'HR'
    }
  ];

  addemployee() {
    this.employees.push({
      id:this.employees.length+1,
      name:this.name,
      email:this.email,
      department:this.department
    })

    this.name='',
    this.email='',
    this.department=''
  }
}
