import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoletaComponent } from './boleta/boleta.component';
import { OrderHistoryComponent } from './order-history/order-history.component';

@Component({
  selector: 'app-trade-module',
  standalone: true,
  imports: [CommonModule, BoletaComponent, OrderHistoryComponent],
  template: `
   <div class="p-6 min-h-screen bg-background text-on-surface">
     <div class="mb-8">
       <h1 class="text-3xl font-bold font-geist tracking-tight text-primary">Mesa de Operações</h1>
       <p class="text-sm text-on-surface-variant mt-2">Bata na melhor oferta com injeção paralela no RabbitMQ.</p>
     </div>
     <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
       <!-- Col 1: Boleta Side -->
       <div class="col-span-1">
         <app-boleta></app-boleta>
       </div>
       <!-- Col 2: Histórico Direto -->
       <div class="col-span-1 md:col-span-3">
         <app-order-history></app-order-history>
       </div>
     </div>
   </div>
  `
})
export class TradeComponent {}
