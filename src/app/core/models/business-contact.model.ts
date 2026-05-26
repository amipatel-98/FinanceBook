export enum ContactType {
  Customer = 'customer',
  Supplier = 'supplier'
}

export interface BusinessContact {
  id: string;
  name: string;
  countryCode: string;
  phone: string;
  type: ContactType;
  source: 'manual' | 'device';
  createdAt: string;
}
