import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-dashboard.html',
  styleUrl: './employee-dashboard.css'
})
export class EmployeeDashboardComponent {

  searchText = '';

  employees = [
    { name: 'Prachi', department: 'IT', salary: 50000, active: true },
    { name: 'Rahul', department: 'HR', salary: 40000, active: true },
    { name: 'Ankit', department: 'Finance', salary: 60000, active: false },
    { name: 'Sneha', department: 'IT', salary: 55000, active: true }
  ];

  get totalEmployees() {
    return this.employees.length;
  }

  get activeEmployees() {
    return this.employees.filter(e => e.active).length;
  }

  get departments() {
    return new Set(this.employees.map(e => e.department)).size;
  }
}