import type { Book } from './Book.js';
import { createServices, type Services } from './composition.js';
import type { Loan } from './Loan.js';
import type { User } from './User.js';

export interface ILibraryUser { // not used properly
  borrow(): void;
  returnBook(): void;
  payFine(): void;
  reserve(): void;
  cancelReservation(): void;
  exportCsv(): void;
  importCsv(): void;
  requestExtension(): void;
  approveExtension(): void;
  banUser(): void;
}

// Façade fine : délègue chaque opération au service qui en est responsable.
export class LibraryManager {
  constructor(private readonly services: Services = createServices()) {}

  createLoan(isbn: string, userName: string): Loan | null {
    return this.services.loanService.createLoan(isbn, userName);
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
