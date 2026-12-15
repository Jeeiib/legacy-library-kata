import type { BookService } from './BookService.js';
import type { UserService } from './UserService.js';

export class ReservationService {
  constructor(private readonly bookService: BookService, private readonly userService: UserService) {}

  // Une réservation n'a de sens que pour un livre déjà emprunté par quelqu'un d'autre.
  reserve(isbn: string, userName: string): boolean {
    const user = this.userService.findUser(userName);
    const book = this.bookService.findBook(isbn);
    if (book == null || user == null) return false;
    if (user.loans.some((loan) => loan.book === book)) return false;
    return book.isBorrowed;
  }
}
