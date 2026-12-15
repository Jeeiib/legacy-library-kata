import type { Book } from './Book.js';
import { createServices, type Services } from './composition.js';
import { BookAlreadyBorrowedError, LoanTargetNotFoundError } from './errors.js';
import type { Loan } from './Loan.js';
import type { User } from './User.js';

// Façade fine : délègue chaque opération au service qui en est responsable.
export class LibraryManager {
  constructor(private readonly services: Services = createServices()) {}

  // Contrat historique : un livre ou un utilisateur inconnu, ou un livre déjà emprunté, donne null.
  // Les refus métier (limite, livre numérique) restent des erreurs.
  createLoan(isbn: string, userName: string): Loan | null {
    try {
      return this.services.loanService.createLoan(isbn, userName);
    } catch (error) {
      if (error instanceof LoanTargetNotFoundError || error instanceof BookAlreadyBorrowedError) return null;
      throw error;
    }
  }

  listLoansFor(name: string): readonly Loan[] | null {
    return this.services.loanService.listLoansFor(name);
  }

  findBook(isbn: string): Book | null { return this.services.bookService.findBook(isbn); }

  findUser(name: string): User | null { return this.services.userService.findUser(name); }

  reserve(isbn: string, userName: string): boolean {
    return this.services.reservationService.reserve(isbn, userName);
  }

  computeFine(isbn: string, userName: string): number {
    return this.services.fineService.computeFine(isbn, userName);
  }

  add(a: number, b: number): number { return this.services.calculator.add(a, b); }
  sub(a: number, b: number): number { return this.services.calculator.sub(a, b); }
  mul(a: number, b: number): number { return this.services.calculator.mul(a, b); }
  div(a: number, b: number): number { return this.services.calculator.div(a, b); }
}
