import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task10',
  imports: [FormsModule],
  standalone:true,
  templateUrl: './task10.html',
  styleUrl: './task10.css',
})
export class Task10 {

  searchText = '';

  employees = [
    { id: 1, name: 'Dhruvi', department: 'IT' },
    { id: 2, name: 'Diya', department: 'Finance' },
    { id: 3, name: 'Jay', department: 'Developer' },
    { id: 4, name: 'Jatin', department: 'Marketing' },
    { id: 5, name: 'Meet', department: 'HR' }
  ]


  filterEmployee() {
    return this.employees.filter((employee) =>
      employee.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}
