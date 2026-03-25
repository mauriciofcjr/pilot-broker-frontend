import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarNavComponent } from './shared/components/sidebar-nav/sidebar-nav.component';
import { AuthService } from './core/services/_auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SidebarNavComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public authService = inject(AuthService);
  protected readonly title = signal('pilot-broker-frontend');
}
