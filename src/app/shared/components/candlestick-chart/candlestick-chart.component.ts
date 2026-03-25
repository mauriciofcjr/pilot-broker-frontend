import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-candlestick-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full h-64 border border-outline-variant/30 rounded-lg bg-surface-container flex items-end justify-between px-8 relative overflow-hidden">
      <!-- Grid lines -->
      <div class="absolute w-full border-b border-outline-variant/50 top-1/4 left-0"></div>
      <div class="absolute w-full border-b border-outline-variant/50 top-1/2 left-0"></div>
      <div class="absolute w-full border-b border-outline-variant/50 top-3/4 left-0"></div>

      <!-- Dummy candles drawing simulation -->
      <div class="relative w-5 h-32 flex flex-col items-center justify-end z-10 transform translate-y-[-10px]">
        <div class="w-1 h-32 bg-success absolute top-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
        <div class="w-4 h-16 bg-success z-20 mb-4 rounded-sm"></div>
      </div>
      <div class="relative w-5 h-24 flex flex-col items-center justify-end z-10 transform translate-y-[-40px]">
        <div class="w-1 h-24 bg-error absolute top-0 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
        <div class="w-4 h-10 bg-error z-20 mb-6 rounded-sm"></div>
      </div>
      <div class="relative w-5 h-40 flex flex-col items-center justify-end z-10 transform translate-y-[-15px]">
        <div class="w-1 h-40 bg-success absolute top-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
        <div class="w-4 h-24 bg-success z-20 mb-2 rounded-sm"></div>
      </div>
      <div class="relative w-5 h-56 flex flex-col items-center justify-end z-10 transform translate-y-[-2px]">
        <div class="w-1 h-56 bg-success absolute top-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
        <div class="w-4 h-32 bg-success z-20 mb-8 rounded-sm"></div>
      </div>
      <div class="relative w-5 h-32 flex flex-col items-center justify-end z-10 transform translate-y-[-45px]">
        <div class="w-1 h-32 bg-error absolute top-0 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
        <div class="w-4 h-12 bg-error z-20 mb-10 rounded-sm"></div>
      </div>
      <div class="relative w-5 h-28 flex flex-col items-center justify-end z-10 transform translate-y-[-30px]">
        <div class="w-1 h-28 bg-error absolute top-0 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
        <div class="w-4 h-16 bg-error z-20 rounded-sm"></div>
      </div>
      <div class="relative w-5 h-48 flex flex-col items-center justify-end z-10 transform translate-y-[-20px]">
        <div class="w-1 h-48 bg-success absolute top-0 shadow-[0_0_8px_rgba(52,211,153,0.5)]"></div>
        <div class="w-4 h-24 bg-success z-20 mb-8 rounded-sm"></div>
      </div>
      
      <!-- Overlay Labels -->
      <div class="absolute top-4 left-6 flex items-center gap-4 z-50">
        <span class="px-2 py-1 bg-surface-variant text-on-surface text-xs font-bold rounded-md uppercase font-mono">FMP Chart</span>
        <span class="text-on-surface-variant text-xs">Intraday 1 Min</span>
      </div>
    </div>
  `
})
export class CandlestickChartComponent {}
