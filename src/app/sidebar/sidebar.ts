import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',      // <-- change this
  templateUrl: './sidebar.html',
  standalone: true              // <-- make Sidebar standalone
})
export class Sidebar {
  facultyOpen = false;
  studentOpen = false;
  approverOpen = false;
  organizationOpen = false;
  settingsOpen = false;

  toggleSubmenu(menu: string) {
    switch (menu) {
      case 'faculty': this.facultyOpen = !this.facultyOpen; break;
      case 'student': this.studentOpen = !this.studentOpen; break;
      case 'approver': this.approverOpen = !this.approverOpen; break;
      case 'organization': this.organizationOpen = !this.organizationOpen; break;
      case 'settings': this.settingsOpen = !this.settingsOpen; break;
    }
  }

  logout() {
    console.log('Logout clicked'); // replace with real logout logic
  }
}
