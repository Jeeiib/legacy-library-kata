import type { Book } from '../Book.js';
import { DatabaseHelper } from '../DatabaseHelper.js';

export interface BookRepository {
  findByIsbn(isbn: string): Book | null;
  findAll(): readonly Book[];
  add(book: Book): void;
}

// Pour l'instant adossé aux tableaux de DatabaseHelper (l'état global sera traité plus tard).
export class InMemoryBookRepository implements BookRepository {
  constructor(private readonly books: Book[] = DatabaseHelper.books) {}

  findByIsbn(isbn: string): Book | null {
    return this.books.find((book) => book.isbn === isbn) ?? null;
  }

  findAll(): readonly Book[] { return this.books; }

  add(book: Book): void { this.books.push(book); }
}
