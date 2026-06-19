import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Counter } from "./counter/counter";
import { Task6 } from './task6/task6';
import { Task7 } from './task7/task7';
import { Task8 } from "./task8/task8";
import { Task9 } from './task9/task9';
import { Task10 } from "./task10/task10";
import { Task11 } from "./task11/task11";
import { Task12 } from "./task12/task12";
import { Task13 } from "./task13/task13";
import { Childtoparent } from "./childtoparent/childtoparent";
import { Task14 } from "./task14/task14";
import { Parenttochild } from "./parenttochild/parenttochild";
import { Task15 } from "./task15/task15";
import { Task16 } from "./task16/task16";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [FormsModule, Counter, Task6, Task7, Task8, Task9, Task10, Task11, Task12, Task13, Childtoparent, Task14, Parenttochild, Task15, Task16],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('finalpractice');
  name = 'Angular 20'

  email='';
  password='';

  imgUrl = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600';

  buttonclick() {
    alert("Button clicked")
  }

  submit(){
    alert("From submit Successfully")
  }
}



