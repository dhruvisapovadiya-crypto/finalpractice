import { Component } from '@angular/core';

@Component({
  selector: 'app-task11',
  imports: [],
  templateUrl: './task11.html',
  styleUrl: './task11.css',
})
export class Task11 {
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

  sortAZ() {
    this.employees.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }
  sortZA() {
    this.employees.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }
}
