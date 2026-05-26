import { EntryType, PaymentMode } from './enums';

export interface CustomField {
  key: string;
  value: string;
}

export interface EntryAttachment {
  id: string;
  name: string;
  type: 'image' | 'pdf';
  dataUrl: string;
}

export interface Entry {
  id: string;
  bookId: string;
  type: EntryType;
  amount: number;
  contact: string;
  contactId?: string;
  remark?: string;
  category: string;
  paymentMode: PaymentMode;
  date: string;
  attachments: EntryAttachment[];
  customFields: CustomField[];
  createdBy: string;
  updatedBy?: string;
  createdAt: string;
  updatedAt: string;
}
