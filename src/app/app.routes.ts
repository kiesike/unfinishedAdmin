import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { FacultyPage } from './faculty/facultyPage';
import { AddFaculty } from './addFaculty/addFaculty';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },

  // Faculty routes
  { path: 'faculty', component: FacultyPage },
  { path: 'faculty/add', component: AddFaculty },

  { path: '**', redirectTo: 'dashboard' }
];
