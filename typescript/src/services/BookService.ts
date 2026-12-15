import type { Book } from '../Book.js';
import type { BookRepository } from '../repositories/BookRepository.js';

export class BookService {
  constructor(private readonly books: BookRepository) {}

  findBook(isbn: string): Book | null { return this.books.findByIsbn(isbn); }

  listBooks(): readonly Book[] { return this.books.findAll(); }
}
