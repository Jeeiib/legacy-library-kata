import type { Book } from './Book.js';
import type { Borrower } from './Borrower.js';

// Observateur d'un emprunt réussi.
export interface LoanListener {
  onBookBorrowed(book: Book, borrower: Borrower): void;
}

export class ConsoleNotifier implements LoanListener {
  onBookBorrowed(book: Book, borrower: Borrower): void {
    console.log(`Notify: ${book.title} was borrowed by ${borrower.name}`);
  }
}
