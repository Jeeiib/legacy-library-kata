import type { Book } from './Book.js';
import { BookFactory } from './BookFactory.js';
import type { Loan } from './Loan.js';
import { User } from './User.js';

// « Base de données » en mémoire : une instance par composition, plus d'état global.
export class InMemoryDatabase {
  readonly books: Book[] = [];
  readonly users: User[] = [];
  readonly loans: Loan[] = [];
}

export function seededDatabase(): InMemoryDatabase {
  const database = new InMemoryDatabase();
  database.users.push(new User('Alice', 'STUDENT'), new User('Bob', 'TEACHER'));
  database.books.push(
    BookFactory.create({ title: 'Clean Code', author: 'Robert C. Martin', isbn: '123-456' }),
    BookFactory.create({ title: 'Effective Java', author: 'Joshua Bloch', isbn: '999-888', format: 'PDF' }),
  );
  return database;
}
