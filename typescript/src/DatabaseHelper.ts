import type { Book } from './Book.js';
import { BookFactory } from './BookFactory.js';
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
      BookFactory.create({ title: 'Clean Code', author: 'Robert C. Martin', isbn: '123-456' }),
      BookFactory.create({ title: 'Effective Java', author: 'Joshua Bloch', isbn: '999-888', format: 'PDF' }),
    );
  }
}

DatabaseHelper.seed();
