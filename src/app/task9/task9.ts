import { Component } from '@angular/core';

@Component({
  selector: 'app-task9',
  imports: [],
  templateUrl: './task9.html',
  styleUrl: './task9.css',
})
export class Task9 {

  employees = [
    {
      id: 1,
      name:'Dhruvi',
      email:'dhruvi5@gmail.com',
      department:'IT'
    },
    {
      id: 2,
      name:'Jay',
      email:'jay@gmail.com',
      department:'Finance'
    } ,
    {
      id: 3,
      name:'Riya',
      email:'riya35@gmail.com',
      department:'HR'
    } 
  ]
}
