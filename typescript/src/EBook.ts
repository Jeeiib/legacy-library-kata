import { Book } from './Book.js';
import type { User } from './User.js';

export class EBook extends Book {
  format!: string; // EPUB, PDF, etc.

  override borrow(user: User): void {
    throw new Error('Cannot borrow EBooks!');
  }
}
