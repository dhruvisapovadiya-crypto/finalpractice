import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-task8',
  standalone:true,
  imports: [],
  templateUrl: './task8.html',
  styleUrl: './task8.css',
})
export class Task8 {

  employee={
    id:1,
    name:'Dhruvi',
    email:'dhruvi5@gmail.com',
    department:'IT',
    salary:23000
  };
}
