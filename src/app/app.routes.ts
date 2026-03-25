import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { StockDetailComponent } from './features/stock-detail/stock-detail.component';
import { ScreenerComponent } from './features/screener/screener.component';
import { TradeComponent } from './features/trade/trade.component';
import { authGuard } from './core/guards/auth.guard';
import { stockDetailResolver } from './features/stock-detail/stock-detail.resolver';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'screener', component: ScreenerComponent, canActivate: [authGuard] },
  { path: 'stocks/:symbol', component: StockDetailComponent, resolve: { profile: stockDetailResolver } },
  { path: 'trade', component: TradeComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
];
