import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { PriceBadgeComponent } from '../../shared/components/price-badge/price-badge.component';

@Component({
  selector: 'app-screener',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PriceBadgeComponent],
  templateUrl: './screener.component.html'
})
export class ScreenerComponent {
  private fb = inject(FormBuilder);
  
  public filterForm: FormGroup = this.fb.group({
    sector: [''],
    marketCap: [''],
    priceUnder: ['']
  });

  public isLoading = false;
  // A mock signal equivalent to the BFF `GET /api/v1/stocks/screener` paginated logic
  public filteredResults: any[] = [];

  onSubmit() {
    this.isLoading = true;
    // Mock simulation wait behavior
    setTimeout(() => {
      this.filteredResults = [
        { symbol: 'AAPL', name: 'Apple Inc.', price: 175.30, change: 1.23, sector: 'Technology' },
        { symbol: 'NVDA', name: 'NVIDIA Corp', price: 875.40, change: 3.21, sector: 'Technology' }
      ];
      this.isLoading = false;
    }, 800);
  }
}
