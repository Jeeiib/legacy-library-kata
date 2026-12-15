import type { Book } from './Book.js';
import type { User } from './User.js';

export class Loan {
  book: Book;
  user: User;
  loanDate: Date;
  dueDate: Date;

  constructor(book: Book, user: User) {
    this.book = book;
    this.user = user;
    this.loanDate = new Date();
    this.dueDate = new Date();
    this.dueDate.setDate(this.dueDate.getDate() + 14);
  }

  // évite une boucle infinie en JSON : user -> loans -> user -> ...
  toJSON() {
    return {
      book: this.book,
      user: { name: this.user.name, type: this.user.type, notes: this.user.notes },
      loanDate: this.loanDate.toISOString().slice(0, 10),
      dueDate: this.dueDate.toISOString().slice(0, 10),
    };
  }
}
