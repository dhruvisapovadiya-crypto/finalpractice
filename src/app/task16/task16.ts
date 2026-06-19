import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { required } from '@angular/forms/signals';

@Component({
  selector: 'app-task16',
  imports: [ReactiveFormsModule],
  templateUrl: './task16.html',
  styleUrl: './task16.css',
})
export class Task16 {
  form=new FormGroup({
    name:new FormControl('',Validators.required),
    email:new FormControl('',[Validators.required,Validators.email]),
    password:new FormControl('',[Validators.required,Validators.minLength(6)])
  });

  submit(){
    console.log(this.form.value);
    
  }
}
