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
    DatabaseHelper.users.push(new User('Alice', 'STUDENT'), new User('Bob', 'TEACHER'));
    DatabaseHelper.books.push(
      new Book('Clean Code', 'Robert C. Martin', '123-456'),
      new EBook('Effective Java', 'Joshua Bloch', '999-888', 'PDF'),
    );
  }
}

DatabaseHelper.seed();
