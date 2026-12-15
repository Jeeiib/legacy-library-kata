import { Book } from './Book.js';
import { EBook } from './EBook.js';

export interface BookSpec {
  title: string;
  author: string;
  isbn: string;
  format?: string; // présent : livre numérique
}

export const BookFactory = {
  create({ title, author, isbn, format }: BookSpec): Book {
    return format != null ? new EBook(title, author, isbn, format) : new Book(title, author, isbn);
  },
};
