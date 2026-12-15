import { Book } from '../src/Book.js';
import { DatabaseHelper } from '../src/DatabaseHelper.js';
import { EBook } from '../src/EBook.js';
import { User } from '../src/User.js';

/**
 * Aide pour préparer les données d'un test (la partie « Arrange »).
 *
 * Au démarrage, la bibliothèque contient :
 *  - les utilisateurs Alice (STUDENT) et Bob (TEACHER) ;
 *  - le livre « Clean Code » (ISBN 123-456) et le livre numérique « Effective Java » (ISBN 999-888).
 */
export const TestData = {
  /** Ajoute un livre papier disponible à la bibliothèque. */
  addBook(isbn: string): Book {
    const book = new Book();
    book.title = 'Livre ' + isbn;
    book.author = 'Auteur inconnu';
    book.isbn = isbn;
    DatabaseHelper.books.push(book);
    return book;
  },

  /** Ajoute un livre numérique à la bibliothèque. */
  addEBook(isbn: string): EBook {
    const ebook = new EBook();
    ebook.title = 'Livre numérique ' + isbn;
    ebook.author = 'Auteur inconnu';
    ebook.isbn = isbn;
    ebook.format = 'EPUB';
    DatabaseHelper.books.push(ebook);
    return ebook;
  },

  /** Ajoute un utilisateur. Types possibles : STUDENT, TEACHER, LIBRARIAN, GUEST. */
  addUser(name: string, type: string): User {
    const user = new User();
    user.name = name;
    user.type = type;
    DatabaseHelper.users.push(user);
    return user;
  },

  /** Nombre de jours entre deux dates (par exemple entre la date d'emprunt et la date de retour). */
  daysBetween(from: Date, to: Date): number {
    return Math.round((to.getTime() - from.getTime()) / (24 * 60 * 60 * 1000));
  },
};
