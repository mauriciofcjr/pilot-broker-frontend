import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/_auth.service';

@Component({
  selector: 'app-sidebar-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar-nav.component.html'
})
export class SidebarNavComponent {
  public authService = inject(AuthService);
  
  logout() {
    this.authService.logout();
    window.location.href = '/login';
  }
}
