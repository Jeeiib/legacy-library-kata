import { Book } from './Book.js';
import type { User } from './User.js';

export class EBook extends Book {
  constructor(title: string, author: string, isbn: string, private readonly _format: string) {
    super(title, author, isbn);
  }

  get format(): string { return this._format; } // EPUB, PDF, etc.

  override borrow(_user: User): void {
    throw new Error('Cannot borrow EBooks!');
  }
}
