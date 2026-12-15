import type { Loan } from './Loan.js';

export class User {
  private readonly _loans: Loan[] = [];

  constructor(
    private readonly _name: string,
    private readonly _type: string, // STUDENT, TEACHER, LIBRARIAN, GUEST...
    private readonly _notes?: string,
  ) {}

  get name(): string { return this._name; }
  get type(): string { return this._type; }
  get notes(): string | undefined { return this._notes; }
  get loans(): readonly Loan[] { return this._loans; }

  addLoan(loan: Loan): void {
    this._loans.push(loan);
  }
}
