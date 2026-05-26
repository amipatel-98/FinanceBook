export interface Book {
  id: string;
  name: string;
  description?: string;
  currency: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

export interface BookSummary {
  book: Book;
  totalIn: number;
  totalOut: number;
  netBalance: number;
  entryCount: number;
  memberCount: number;
  lastUpdatedAt: string;
}
