import { beforeEach, describe, expect, it } from 'vitest';
import type { Book } from '../../src/Book.js';
import type { Borrower } from '../../src/Borrower.js';
import { DatabaseHelper } from '../../src/DatabaseHelper.js';
import { createServices } from '../../src/composition.js';
import type { LoanListener } from '../../src/LoanListener.js';
import { TestData } from '../TestData.js';

class RecordingListener implements LoanListener {
  readonly events: { book: Book; borrower: Borrower }[] = [];
  onBookBorrowed(book: Book, borrower: Borrower): void {
    this.events.push({ book, borrower });
  }
}

describe('LoanService · événement « livre emprunté »', () => {
  beforeEach(() => {
    DatabaseHelper.reset();
  });

  // Casse attrapée : listener non appelé, ou appelé avec le mauvais livre / emprunteur, ou appelé pour un refus.
  it("prévient les listeners avec le livre et l'emprunteur, et seulement si l'emprunt réussit", () => {
    const listener = new RecordingListener();
    const { loanService, bookService, userService } = createServices({ listeners: [listener] });

    loanService.createLoan('123-456', 'Alice');
    TestData.addBook('222');
    loanService.createLoan('123-456', 'Bob'); // déjà emprunté : refusé sans événement

    expect(listener.events).toHaveLength(1);
    expect(listener.events[0].book).toBe(bookService.findBook('123-456'));
    expect(listener.events[0].borrower).toBe(userService.findUser('Alice'));
  });
});
