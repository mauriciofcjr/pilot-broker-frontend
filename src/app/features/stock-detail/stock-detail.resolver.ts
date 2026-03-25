import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, ResolveFn } from '@angular/router';
import { StockDetailService } from './stock-detail.service';
import { Observable, catchError, of } from 'rxjs';

export const stockDetailResolver: ResolveFn<any> = (route: ActivatedRouteSnapshot) => {
  const stockService = inject(StockDetailService);
  const symbol = route.paramMap.get('symbol') || 'AAPL';
  
  return stockService.getProfileAndQuote(symbol).pipe(
    catchError(() => {
      // In a real app we would navigate to a 404/Error page. 
      // Resolving null allows component logic to show "Not Found" message gracefully.
      return of(null); 
    })
  );
};
