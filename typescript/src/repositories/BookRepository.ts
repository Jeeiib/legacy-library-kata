import type { Book } from '../Book.js';
import type { InMemoryDatabase } from '../InMemoryDatabase.js';

export interface BookRepository {
  findByIsbn(isbn: string): Book | null;
  findAll(): readonly Book[];
  add(book: Book): void;
}

// Adossé à une InMemoryDatabase injectée.
export class InMemoryBookRepository implements BookRepository {
  private readonly books: Book[];

  constructor(database: InMemoryDatabase) {
    this.books = database.books;
  }

  findByIsbn(isbn: string): Book | null {
    return this.books.find((book) => book.isbn === isbn) ?? null;
  }

  findAll(): readonly Book[] { return this.books; }

  add(book: Book): void { this.books.push(book); }
}
