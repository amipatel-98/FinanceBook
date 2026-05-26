import {
  Book,
  BookMember,
  BookRole,
  Entry,
  EntryType,
  GlobalRole,
  PaymentMode,
  User
} from '../models';

export const DEFAULT_CATEGORIES = [
  'Salary',
  'Bonus',
  'Profit',
  'Deposit',
  'Rent',
  'Utilities',
  'Purchase',
  'Refund',
  'Loan',
  'Investment',
  'Other'
];

export const DUMMY_USERS: User[] = [
  {
    id: 'u1',
    name: 'Rajesh Kumar',
    email: 'admin@cashbook.com',
    password: 'admin123',
    phone: '+91 98765 43210',
    globalRole: GlobalRole.Admin,
    active: true
  },
  {
    id: 'u2',
    name: 'Priya Sharma',
    email: 'accountant@cashbook.com',
    password: 'acc123',
    phone: '+91 98765 43211',
    globalRole: GlobalRole.Accountant,
    active: true
  },
  {
    id: 'u3',
    name: 'Amit Patel',
    email: 'operator@cashbook.com',
    password: 'op123',
    phone: '+91 98765 43212',
    globalRole: GlobalRole.Accountant,
    active: true
  },
  {
    id: 'u4',
    name: 'Sneha Reddy',
    email: 'viewer@cashbook.com',
    password: 'view123',
    phone: '+91 98765 43213',
    globalRole: GlobalRole.Accountant,
    active: true
  }
];

export const DUMMY_BOOKS: Book[] = [
  {
    id: 'b1',
    name: 'Main Office Cash',
    description: 'Daily office petty cash and collections',
    currency: 'INR',
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-05-20T10:00:00Z',
    createdBy: 'u1'
  },
  {
    id: 'b2',
    name: 'Shop Counter',
    description: 'Retail shop cash register',
    currency: 'INR',
    createdAt: '2025-02-01T10:00:00Z',
    updatedAt: '2025-05-18T10:00:00Z',
    createdBy: 'u2'
  },
  {
    id: 'b3',
    name: 'Project Alpha',
    description: 'Construction project site expenses',
    currency: 'INR',
    createdAt: '2025-03-10T10:00:00Z',
    updatedAt: '2025-05-15T10:00:00Z',
    createdBy: 'u2'
  }
];

export const DUMMY_MEMBERS: BookMember[] = [
  { id: 'm1', bookId: 'b1', userId: 'u1', role: BookRole.BookAdmin, invitedAt: '2025-01-15T10:00:00Z', joinedAt: '2025-01-15T10:00:00Z', status: 'active' },
  { id: 'm2', bookId: 'b1', userId: 'u2', role: BookRole.BookAdmin, invitedAt: '2025-01-16T10:00:00Z', joinedAt: '2025-01-16T10:00:00Z', status: 'active' },
  { id: 'm3', bookId: 'b1', userId: 'u3', role: BookRole.DataOperator, invitedAt: '2025-02-01T10:00:00Z', joinedAt: '2025-02-02T10:00:00Z', status: 'active' },
  { id: 'm4', bookId: 'b1', userId: 'u4', role: BookRole.Viewer, invitedAt: '2025-02-10T10:00:00Z', joinedAt: '2025-02-11T10:00:00Z', status: 'active' },
  { id: 'm5', bookId: 'b2', userId: 'u2', role: BookRole.BookAdmin, invitedAt: '2025-02-01T10:00:00Z', joinedAt: '2025-02-01T10:00:00Z', status: 'active' },
  { id: 'm6', bookId: 'b2', userId: 'u3', role: BookRole.DataOperator, invitedAt: '2025-02-05T10:00:00Z', joinedAt: '2025-02-06T10:00:00Z', status: 'active' },
  { id: 'm7', bookId: 'b3', userId: 'u2', role: BookRole.BookAdmin, invitedAt: '2025-03-10T10:00:00Z', joinedAt: '2025-03-10T10:00:00Z', status: 'active' },
  { id: 'm8', bookId: 'b3', userId: 'u4', role: BookRole.Viewer, invitedAt: '2025-03-12T10:00:00Z', joinedAt: '2025-03-13T10:00:00Z', status: 'active' }
];

export const DUMMY_ENTRIES: Entry[] = [
  {
    id: 'e1', bookId: 'b1', type: EntryType.CashIn, amount: 50000, contact: 'ABC Corp',
    remark: 'Monthly retainer', category: 'Deposit', paymentMode: PaymentMode.Bank, date: '2025-05-01',
    attachments: [], customFields: [{ key: 'Invoice No', value: 'INV-2025-041' }],
    createdBy: 'u2', createdAt: '2025-05-01T09:00:00Z', updatedAt: '2025-05-01T09:00:00Z'
  },
  {
    id: 'e2', bookId: 'b1', type: EntryType.CashOut, amount: 12000, contact: 'Stationery Mart',
    remark: 'Office supplies', category: 'Purchase', paymentMode: PaymentMode.Cash, date: '2025-05-03',
    attachments: [], customFields: [],
    createdBy: 'u3', createdAt: '2025-05-03T11:00:00Z', updatedAt: '2025-05-03T11:00:00Z'
  },
  {
    id: 'e3', bookId: 'b1', type: EntryType.CashIn, amount: 25000, contact: 'XYZ Ltd',
    remark: 'Project milestone payment', category: 'Profit', paymentMode: PaymentMode.Online, date: '2025-05-05',
    attachments: [], customFields: [],
    createdBy: 'u2', createdAt: '2025-05-05T14:00:00Z', updatedAt: '2025-05-05T14:00:00Z'
  },
  {
    id: 'e4', bookId: 'b1', type: EntryType.CashOut, amount: 8000, contact: 'Electric Board',
    remark: 'May electricity bill', category: 'Utilities', paymentMode: PaymentMode.Upi, date: '2025-05-08',
    attachments: [], customFields: [],
    createdBy: 'u3', createdAt: '2025-05-08T10:00:00Z', updatedAt: '2025-05-08T10:00:00Z'
  },
  {
    id: 'e5', bookId: 'b1', type: EntryType.CashOut, amount: 15000, contact: 'Ramesh Singh',
    remark: 'Staff salary advance', category: 'Salary', paymentMode: PaymentMode.Cheque, date: '2025-05-10',
    attachments: [], customFields: [{ key: 'Employee ID', value: 'EMP-102' }],
    createdBy: 'u2', createdAt: '2025-05-10T09:00:00Z', updatedAt: '2025-05-10T09:00:00Z'
  },
  {
    id: 'e6', bookId: 'b1', type: EntryType.CashIn, amount: 5000, contact: 'Walk-in Customer',
    remark: 'Cash sale', category: 'Profit', paymentMode: PaymentMode.Cash, date: '2025-05-12',
    attachments: [], customFields: [],
    createdBy: 'u3', createdAt: '2025-05-12T16:00:00Z', updatedAt: '2025-05-12T16:00:00Z'
  },
  {
    id: 'e7', bookId: 'b2', type: EntryType.CashIn, amount: 18500, contact: 'Daily Sales',
    remark: 'Counter collection', category: 'Profit', paymentMode: PaymentMode.Cash, date: '2025-05-14',
    attachments: [], customFields: [],
    createdBy: 'u3', createdAt: '2025-05-14T20:00:00Z', updatedAt: '2025-05-14T20:00:00Z'
  },
  {
    id: 'e8', bookId: 'b2', type: EntryType.CashOut, amount: 3200, contact: 'Vendor Supplies',
    remark: 'Stock replenishment', category: 'Purchase', paymentMode: PaymentMode.DebitCard, date: '2025-05-15',
    attachments: [], customFields: [],
    createdBy: 'u3', createdAt: '2025-05-15T11:00:00Z', updatedAt: '2025-05-15T11:00:00Z'
  },
  {
    id: 'e9', bookId: 'b3', type: EntryType.CashIn, amount: 100000, contact: 'Builder Client',
    remark: 'Phase 2 advance', category: 'Deposit', paymentMode: PaymentMode.Bank, date: '2025-05-01',
    attachments: [], customFields: [{ key: 'Contract', value: 'CNT-ALPHA-02' }],
    createdBy: 'u2', createdAt: '2025-05-01T08:00:00Z', updatedAt: '2025-05-01T08:00:00Z'
  },
  {
    id: 'e10', bookId: 'b3', type: EntryType.CashOut, amount: 45000, contact: 'Cement Supplier',
    remark: 'Bulk cement delivery', category: 'Purchase', paymentMode: PaymentMode.Cheque, date: '2025-05-06',
    attachments: [], customFields: [],
    createdBy: 'u2', createdAt: '2025-05-06T13:00:00Z', updatedAt: '2025-05-06T13:00:00Z'
  },
  {
    id: 'e11', bookId: 'b3', type: EntryType.CashOut, amount: 12000, contact: 'Labor Contractor',
    remark: 'Weekly wages', category: 'Salary', paymentMode: PaymentMode.Cash, date: '2025-05-12',
    attachments: [], customFields: [],
    createdBy: 'u2', createdAt: '2025-05-12T17:00:00Z', updatedAt: '2025-05-12T17:00:00Z'
  },
  {
    id: 'e12', bookId: 'b1', type: EntryType.CashIn, amount: 10000, contact: 'Bonus Pool',
    remark: 'Q1 performance bonus received', category: 'Bonus', paymentMode: PaymentMode.Online, date: '2025-05-20',
    updatedBy: 'u1',
    attachments: [], customFields: [],
    createdBy: 'u1', createdAt: '2025-05-20T10:00:00Z', updatedAt: '2025-05-20T10:00:00Z'
  }
];

export const DEMO_CREDENTIALS_HINT = [
  { role: 'Admin', email: 'admin@cashbook.com', password: 'admin123' },
  { role: 'Accountant', email: 'accountant@cashbook.com', password: 'acc123' },
  { role: 'Data Operator', email: 'operator@cashbook.com', password: 'op123' },
  { role: 'Viewer', email: 'viewer@cashbook.com', password: 'view123' }
];
