export type PaymentType = 'UPI' | 'Cash' | 'Card' | 'Other';
export type UPIApp = 'Paytm' | 'PhonePe' | 'GPay' | 'BHIM' | 'Other';

export interface Expense {
  id: string;
  amount: number;
  date: any; // Firestore Timestamp or Date
  reason: string;
  paymentType: PaymentType;
  upiApp?: UPIApp;
  createdAt?: any;
}
