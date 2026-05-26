import { BusinessContact, ContactType } from '../models/business-contact.model';

export const DUMMY_BUSINESS_CONTACTS: BusinessContact[] = [
  {
    id: 'ct1',
    name: 'ABC Corp',
    countryCode: '+91',
    phone: '9876543210',
    type: ContactType.Customer,
    source: 'manual',
    createdAt: '2025-01-10T10:00:00Z'
  },
  {
    id: 'ct2',
    name: 'Stationery Mart',
    countryCode: '+91',
    phone: '9123456780',
    type: ContactType.Supplier,
    source: 'manual',
    createdAt: '2025-02-01T10:00:00Z'
  },
  {
    id: 'ct3',
    name: 'XYZ Ltd',
    countryCode: '+91',
    phone: '9988776655',
    type: ContactType.Customer,
    source: 'manual',
    createdAt: '2025-03-15T10:00:00Z'
  }
];
