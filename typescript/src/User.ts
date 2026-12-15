import type { Borrower } from './Borrower.js';
import type { Loan } from './Loan.js';

export type UserType = 'STUDENT' | 'TEACHER' | 'LIBRARIAN' | 'GUEST';

export class User implements Borrower {
  private readonly _loans: Loan[] = [];

  constructor(
    private readonly _name: string,
    private readonly _type: UserType,
    private readonly _notes?: string,
  ) {}

  get name(): string { return this._name; }
  get type(): UserType { return this._type; }
  get notes(): string | undefined { return this._notes; }
  get loans(): readonly Loan[] { return this._loans; }

  addLoan(loan: Loan): void {
    this._loans.push(loan);
  }
}
