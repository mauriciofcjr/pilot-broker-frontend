import { Component, Input, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-price-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="inline-flex items-center px-2 py-1 rounded text-xs font-semibold"
          [ngClass]="colorClass()">
      <span *ngIf="value() > 0">+</span>{{ value() | number:'1.2-2' }}%
    </span>
  `,
})
export class PriceBadgeComponent {
  // Using angular 17+ features (Signals for inputs logic)
  priceValue = signal<number>(0);
  
  @Input() set valueIn(val: number) {
    this.priceValue.set(val);
  }
  
  value = this.priceValue.asReadonly();

  colorClass = computed(() => {
    const v = this.value();
    if (v > 0) return 'bg-success/20 text-success border border-success/30';
    if (v < 0) return 'bg-error/20 text-error border border-error/30';
    return 'bg-outline-variant text-on-surface-variant border border-outline-variant';
  });
}
