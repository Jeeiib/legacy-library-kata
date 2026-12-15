import type { Loan } from './Loan.js';

// Ce dont LoanService a besoin d'un emprunteur : son type, ses emprunts, pouvoir en ajouter.
export interface Borrower {
  readonly name: string;
  readonly type: string;
  readonly loans: readonly Loan[];
  addLoan(loan: Loan): void;
}
