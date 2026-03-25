import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface StockProfile { symbol: string; companyName: string; price: number; }
@Injectable({ providedIn: 'root' })
export class StockDetailService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/api/v1/stocks`;

  getProfileAndQuote(symbol: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${symbol}`);
  }

  getFundamentals(symbol: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${symbol}/fundamentals`);
  }

  getGovernance(symbol: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${symbol}/governance`);
  }
}
