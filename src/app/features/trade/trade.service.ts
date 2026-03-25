import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface OrderRequestDto { symbol: string; tipo: 'BUY' | 'SELL'; quantidade: number; preco: number; }
export interface OrderResponseDto { orderId: number; symbol: string; tipo: string; quantidade: number; preco: number; status: string; dataCriacao: string; }

@Injectable({ providedIn: 'root' })
export class TradeService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/api/v1/trade`;

  // Application state for History
  public ordersSignal = signal<OrderResponseDto[]>([]);

  submitOrder(order: OrderRequestDto): Observable<{ orderId: number; status: string; message: string }> {
    return this.http.post<any>(`${this.baseUrl}/order`, order).pipe(
      tap(() => this.fetchOrderHistory().subscribe()) // Re-fetch on successful submittion
    );
  }

  fetchOrderHistory(): Observable<OrderResponseDto[]> {
    return this.http.get<OrderResponseDto[]>(`${this.baseUrl}/orders`).pipe(
      tap(orders => this.ordersSignal.set(orders))
    );
  }
}
