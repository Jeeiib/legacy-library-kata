import { Book } from './Book.js';
import { EBook } from './EBook.js';
import type { Loan } from './Loan.js';
import { User } from './User.js';

export class DatabaseHelper {
  static books: Book[] = [];
  static users: User[] = [];
  static loans: Loan[] = [];

  // Remet la « base de données » dans son état de départ (utilisé par les tests)
  static reset(): void {
    DatabaseHelper.books.length = 0;
    DatabaseHelper.users.length = 0;
    DatabaseHelper.loans.length = 0;
    DatabaseHelper.seed();
  }

  static seed(): void {
    const alice = new User();
    alice.name = 'Alice';
    alice.type = 'STUDENT';
    DatabaseHelper.users.push(alice);

    const bob = new User();
    bob.name = 'Bob';
    bob.type = 'TEACHER';
    DatabaseHelper.users.push(bob);

    const b1 = new Book();
    b1.title = 'Clean Code';
    b1.author = 'Robert C. Martin';
    b1.isbn = '123-456';
    DatabaseHelper.books.push(b1);

    const eb = new EBook();
    eb.title = 'Effective Java';
    eb.author = 'Joshua Bloch';
    eb.isbn = '999-888';
    eb.format = 'PDF';
    DatabaseHelper.books.push(eb);
  }
}

DatabaseHelper.seed();
