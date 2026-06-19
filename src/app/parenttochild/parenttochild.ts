import { Component } from '@angular/core';
import { email } from '@angular/forms/signals';
import { Task15 } from "../task15/task15";

@Component({
  selector: 'app-parenttochild',
  imports: [Task15],
  templateUrl: './parenttochild.html',
  styleUrl: './parenttochild.css',
})
export class Parenttochild {

  employee=
    {
      id:1,
      name:'Dhruvi',
      email:'dhruvi2@gmail.com',
      department:'IT'
    }
  
}
