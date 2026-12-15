import { Book } from './Book.js';

export class EBook extends Book {
  constructor(title: string, author: string, isbn: string, private readonly _format: string) {
    super(title, author, isbn);
  }

  get format(): string { return this._format; } // EPUB, PDF, etc.

  override isLendable(): boolean { return false; }
}
