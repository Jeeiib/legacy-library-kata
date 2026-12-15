import type { InMemoryDatabase } from '../InMemoryDatabase.js';
import type { Loan } from '../Loan.js';

export interface LoanRepository {
  findAll(): readonly Loan[];
  add(loan: Loan): void;
}

export class InMemoryLoanRepository implements LoanRepository {
  private readonly loans: Loan[];

  constructor(database: InMemoryDatabase) {
    this.loans = database.loans;
  }

  findAll(): readonly Loan[] { return this.loans; }

  add(loan: Loan): void { this.loans.push(loan); }
}
