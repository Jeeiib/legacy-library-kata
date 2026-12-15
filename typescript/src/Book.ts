import { Loan } from './Loan.js';
import type { User } from './User.js';

export class Book {
  private borrowed = false;

  constructor(
    private readonly _title: string,
    private readonly _author: string,
    private readonly _isbn: string,
  ) {}

  get title(): string { return this._title; }
  get author(): string { return this._author; }
  get isbn(): string { return this._isbn; }
  get isBorrowed(): boolean { return this.borrowed; }

  markBorrowed(): void {
    this.borrowed = true;
  }

  // Comportement hérité : l'erreur est levée APRÈS l'enregistrement de l'emprunt.
  borrow(user: User): void {
    this.markBorrowed();
    user.addLoan(new Loan(this, user));
    if (user.type === 'STUDENT' && user.loans.length > 3) {
      throw new Error('Too many loans');
    }
  }
}
