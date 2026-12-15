import { DatabaseHelper } from '../DatabaseHelper.js';
import type { Loan } from '../Loan.js';

export interface LoanRepository {
  findAll(): readonly Loan[];
  add(loan: Loan): void;
}

export class InMemoryLoanRepository implements LoanRepository {
  constructor(private readonly loans: Loan[] = DatabaseHelper.loans) {}

  findAll(): readonly Loan[] { return this.loans; }

  add(loan: Loan): void { this.loans.push(loan); }
}
