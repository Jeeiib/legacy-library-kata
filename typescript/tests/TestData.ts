import type { Book } from '../src/Book.js';
import { BookFactory } from '../src/BookFactory.js';
import type { InMemoryDatabase } from '../src/InMemoryDatabase.js';
import type { EBook } from '../src/EBook.js';
import { User, type UserType } from '../src/User.js';

/**
 * Aide pour préparer les données d'un test (la partie « Arrange »).
 *
 * Au démarrage, la bibliothèque contient :
 *  - les utilisateurs Alice (STUDENT) et Bob (TEACHER) ;
 *  - le livre « Clean Code » (ISBN 123-456) et le livre numérique « Effective Java » (ISBN 999-888).
 */
export const TestData = {
  for(database: InMemoryDatabase) {
    return {
    /** Ajoute un livre papier disponible à la bibliothèque. */
    addBook(isbn: string): Book {
      const book = BookFactory.create({ title: 'Livre ' + isbn, author: 'Auteur inconnu', isbn });
      database.books.push(book);
      return book;
    },

    /** Ajoute un livre numérique à la bibliothèque. */
    addEBook(isbn: string): EBook {
      const ebook = BookFactory.create({ title: 'Livre numérique ' + isbn, author: 'Auteur inconnu', isbn, format: 'EPUB' }) as EBook;
      database.books.push(ebook);
      return ebook;
    },

    /** Ajoute un utilisateur. Types possibles : STUDENT, TEACHER, LIBRARIAN, GUEST. */
    addUser(name: string, type: UserType): User {
      const user = new User(name, type);
      database.users.push(user);
      return user;
    },
    };
  },

  /** Nombre de jours entre deux dates (par exemple entre la date d'emprunt et la date de retour). */
  daysBetween(from: Date, to: Date): number {
    return Math.round((to.getTime() - from.getTime()) / (24 * 60 * 60 * 1000));
  },
};
