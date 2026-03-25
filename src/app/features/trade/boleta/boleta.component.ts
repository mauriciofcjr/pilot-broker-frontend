import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TradeService, OrderRequestDto } from '../trade.service';

@Component({
  selector: 'app-boleta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './boleta.component.html'
})
export class BoletaComponent {
  private fb = inject(FormBuilder);
  private tradeService = inject(TradeService);

  public orderForm: FormGroup = this.fb.group({
    symbol: ['', [Validators.required, Validators.maxLength(10)]],
    tipo: ['BUY', Validators.required],
    quantidade: [null, [Validators.required, Validators.min(1)]],
    preco: [null, [Validators.required, Validators.min(0.01)]]
  });

  public isSubmitting = false;
  public successMessage = '';
  public errorMessage = '';

  onSubmit() {
    if (this.orderForm.invalid) return;

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const orderData: OrderRequestDto = this.orderForm.value;

    this.tradeService.submitOrder(orderData).subscribe({
      next: (res) => {
        this.successMessage = `Ordem #${res.orderId} enviada para processamento RabbitMQ! (${res.status})`;
        this.isSubmitting = false;
        this.orderForm.reset({ tipo: orderData.tipo }); // Keep the previous trade direction
      },
      error: () => {
        this.errorMessage = "Erro ao injetar ordem - Verifique sua conexão e saldo na nuvem.";
        this.isSubmitting = false;
      }
    });
  }
}
