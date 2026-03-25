import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TradeService } from '../trade.service';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-history.component.html'
})
export class OrderHistoryComponent implements OnInit {
  public tradeService = inject(TradeService);

  ngOnInit() {
    this.tradeService.fetchOrderHistory().subscribe();
  }
}
