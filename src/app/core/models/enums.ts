export enum GlobalRole {
  Admin = 'admin',
  Accountant = 'accountant'
}

export enum BookRole {
  BookAdmin = 'book_admin',
  DataOperator = 'data_operator',
  Viewer = 'viewer'
}

export enum EntryType {
  CashIn = 'cash_in',
  CashOut = 'cash_out'
}

export enum ReportType {
  DayWise = 'day_wise',
  ContactWise = 'contact_wise',
  CategoryWise = 'category_wise',
  AllEntries = 'all_entries'
}

export enum ExportFormat {
  Excel = 'excel',
  Pdf = 'pdf'
}

export enum PaymentMode {
  Cash = 'cash',
  Online = 'online',
  DebitCard = 'debit_card',
  CreditCard = 'credit_card',
  Cheque = 'cheque',
  Bank = 'bank',
  Upi = 'upi',
  Other = 'other'
}
