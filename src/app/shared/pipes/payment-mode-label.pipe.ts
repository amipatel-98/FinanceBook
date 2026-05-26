import { Pipe, PipeTransform } from '@angular/core';
import { getPaymentModeLabel } from '../../core/data/payment-modes';
import { PaymentMode } from '../../core/models';

@Pipe({ name: 'paymentModeLabel' })
export class PaymentModeLabelPipe implements PipeTransform {
  transform(value: PaymentMode | string | null | undefined): string {
    if (!value) return 'Cash';
    return getPaymentModeLabel(value);
  }
}
