import { Component } from '@angular/core';

@Component({
  selector: 'app-task13',
  imports: [],
  templateUrl: './task13.html',
  styleUrl: './task13.css',
})
export class Task13 {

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

  deleteEmployee(index: number) {
    this.employees.splice(index, 1)
  }
}
