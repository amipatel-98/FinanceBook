import { PaymentMode } from '../models';

export interface PaymentModeOption {
  value: PaymentMode;
  label: string;
  icon: string;
}

export const PRIMARY_PAYMENT_MODES: PaymentModeOption[] = [
  { value: PaymentMode.Cash, label: 'Cash', icon: 'cash-outline' },
  { value: PaymentMode.Online, label: 'Online', icon: 'globe-outline' }
];

export const MORE_PAYMENT_MODES: PaymentModeOption[] = [
  { value: PaymentMode.DebitCard, label: 'Debit Card', icon: 'card-outline' },
  { value: PaymentMode.CreditCard, label: 'Credit Card', icon: 'card-outline' },
  { value: PaymentMode.Cheque, label: 'Cheque', icon: 'document-text-outline' },
  { value: PaymentMode.Bank, label: 'Bank Transfer', icon: 'business-outline' },
  { value: PaymentMode.Upi, label: 'UPI', icon: 'phone-portrait-outline' },
  { value: PaymentMode.Other, label: 'Other', icon: 'ellipsis-horizontal-outline' }
];

export const ALL_PAYMENT_MODES = [...PRIMARY_PAYMENT_MODES, ...MORE_PAYMENT_MODES];

export function getPaymentModeLabel(mode: PaymentMode | string): string {
  return ALL_PAYMENT_MODES.find(m => m.value === mode)?.label ?? mode;
}
