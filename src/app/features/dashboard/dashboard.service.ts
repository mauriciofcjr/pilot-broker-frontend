import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subscription, interval, switchMap, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface IIndexQuote { symbol: string; name: string; price: number; change: number; }
export interface IActivelyTrading { symbol: string; name: string; price: number; change: number; volume: number; }
export interface IEconomicEvent { event: string; date: string; impact: string; }

export interface IDashboardResponse {
  indices: IIndexQuote[];
  activelyTrading: IActivelyTrading[];
  economicCalendar: IEconomicEvent[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private _http = inject(HttpClient);
  private _baseUrl = `${environment.apiUrl}/api/v1/dashboard`;
  private _pollingSub?: Subscription;

  // Signals to feed the template reactively and synchronously
  _indicesSignal = signal<IIndexQuote[]>([]);
  _activelyTradingSignal = signal<IActivelyTrading[]>([]);
  _calendarSignal = signal<IEconomicEvent[]>([]);
  _isLoading = signal<boolean>(false);

  private fetchData() {
    this._isLoading.set(true);
    return this._http.get<IDashboardResponse>(this._baseUrl).pipe(
      tap(res => {
        this._indicesSignal.set(res.indices || []);
        this._activelyTradingSignal.set(res.activelyTrading || []);
        this._calendarSignal.set(res.economicCalendar || []);
        this._isLoading.set(false);
      })
    );
  }

  startPolling(intervalMs = 15000): void {
    // Initial fetch
    this.fetchData().subscribe();
    
    // Start reactive polling
    this._pollingSub = interval(intervalMs).pipe(
      switchMap(() => this.fetchData())
    ).subscribe();
  }

  stopPolling(): void {
    if (this._pollingSub) {
      this._pollingSub.unsubscribe();
      this._pollingSub = undefined;
    }
  }
}
