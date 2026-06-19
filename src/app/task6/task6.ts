import { Component } from '@angular/core';

@Component({
  selector: 'app-task6',
  imports: [],
  templateUrl: './task6.html',
  styleUrl: './task6.css',
})
export class Task6 {
  isVisible=true;

  toggle(){
    this.isVisible=!this.isVisible;
  }
}
