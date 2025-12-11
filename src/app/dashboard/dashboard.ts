import { Component } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar'; // make sure path is correct
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  standalone: true,
  imports: [CommonModule, Sidebar]  // <-- import Sidebar here
})
export class Dashboard {}
