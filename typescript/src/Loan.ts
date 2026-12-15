import type { Book } from './Book.js';
import type { User } from './User.js';

const LOAN_DURATION_DAYS = 14;

export class Loan {
  private readonly _loanDate: Date;
  private readonly _dueDate: Date;

  constructor(private readonly _book: Book, private readonly _user: User) {
    this._loanDate = new Date();
    this._dueDate = new Date();
    this._dueDate.setDate(this._dueDate.getDate() + LOAN_DURATION_DAYS);
  }

  get book(): Book { return this._book; }
  get user(): User { return this._user; }
  get loanDate(): Date { return new Date(this._loanDate); }
  get dueDate(): Date { return new Date(this._dueDate); }
}
