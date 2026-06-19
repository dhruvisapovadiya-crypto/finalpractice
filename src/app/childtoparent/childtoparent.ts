import { Component, EventEmitter, Output, output } from '@angular/core';

@Component({
  selector: 'app-childtoparent',
  imports: [],
  standalone: true,
  templateUrl: './childtoparent.html',
  styleUrl: './childtoparent.css',
})
export class Childtoparent {

  @Output() msg = new EventEmitter();

  send() {
    this.msg.emit("Hello Parent !!")
  }
}
