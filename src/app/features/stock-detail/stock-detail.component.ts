import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PriceBadgeComponent } from '../../shared/components/price-badge/price-badge.component';
import { CandlestickChartComponent } from '../../shared/components/candlestick-chart/candlestick-chart.component';

@Component({
  selector: 'app-stock-detail',
  standalone: true,
  imports: [CommonModule, PriceBadgeComponent, CandlestickChartComponent],
  templateUrl: './stock-detail.component.html'
})
export class StockDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);

  public symbol: string = '';
  public initialProfile: any = null;
  public activeTab: 'overview' | 'fundamentals' | 'governance' = 'overview';

  ngOnInit() {
    this.symbol = this.route.snapshot.paramMap.get('symbol') || '';
    
    // Receives resolved data configured on router
    this.initialProfile = this.route.snapshot.data['profile'];
  }

  switchTab(tab: 'overview' | 'fundamentals' | 'governance') {
    this.activeTab = tab;
  }
}
