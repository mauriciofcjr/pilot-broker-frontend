import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from './dashboard.service';
import { PriceBadgeComponent } from '../../shared/components/price-badge/price-badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, PriceBadgeComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit, OnDestroy {
  public dashboardService = inject(DashboardService);
  
  ngOnInit() {
    // Begin data fetching loop based on 15s standard PRD rule
    this.dashboardService.startPolling(15000);
  }

  ngOnDestroy() {
    // Kill the interval loop unmounting Dashboard to prevent memory leak
    this.dashboardService.stopPolling();
  }
}
