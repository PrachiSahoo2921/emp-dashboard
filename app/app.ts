import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeDashboardComponent } from './employee-dashboard/employee-dashboard';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, EmployeeDashboardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}