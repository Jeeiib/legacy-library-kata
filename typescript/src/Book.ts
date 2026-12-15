import { Loan } from './Loan.js';
import type { User } from './User.js';

export class Book {
  title!: string;
  author!: string;
  isbn!: string;
  isBorrowed = false;

  borrow(user: User): void {
    this.isBorrowed = true;
    if (user.loans == null) user.loans = [];
    user.loans.push(new Loan(this, user));
    if (user.type != null && user.type === 'STUDENT' && user.loans.length > 3) {
      throw new Error('Too many loans');
    }
  }
}
