import { Component } from '@angular/core';
import { Childtoparent } from "../childtoparent/childtoparent";

@Component({
  selector: 'app-task14',
  imports: [Childtoparent],
  templateUrl: './task14.html',
  styleUrl: './task14.css',
})
export class Task14 {

  data='';

  getData(value:any){
    this.data=value
  }
}
