import { BookAlreadyBorrowedError } from '../../src/errors.js';
import { describe, expect, it } from 'vitest';
import type { Book } from '../../src/Book.js';
import type { Borrower } from '../../src/Borrower.js';
import { createServices } from '../../src/composition.js';
import { seededDatabase } from '../../src/InMemoryDatabase.js';
import type { LoanListener } from '../../src/LoanListener.js';
import { TestData } from '../TestData.js';

class RecordingListener implements LoanListener {
  readonly events: { book: Book; borrower: Borrower }[] = [];
  onBookBorrowed(book: Book, borrower: Borrower): void {
    this.events.push({ book, borrower });
  }
}

describe('LoanService · événement « livre emprunté »', () => {
  // Casse attrapée : listener non appelé, ou appelé avec le mauvais livre / emprunteur, ou appelé pour un refus.
  it("prévient les listeners avec le livre et l'emprunteur, et seulement si l'emprunt réussit", () => {
    const listener = new RecordingListener();
    const database = seededDatabase();
    const { loanService, bookService, userService } = createServices({ database, listeners: [listener] });

    loanService.createLoan('123-456', 'Alice');
    TestData.for(database).addBook('222');
    // déjà emprunté : refusé sans événement
    expect(() => loanService.createLoan('123-456', 'Bob')).toThrow(BookAlreadyBorrowedError);

    expect(listener.events).toHaveLength(1);
    expect(listener.events[0].book).toBe(bookService.findBook('123-456'));
    expect(listener.events[0].borrower).toBe(userService.findUser('Alice'));
  });
});
