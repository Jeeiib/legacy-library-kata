import { Loan } from '../Loan.js';
import type { LoanRepository } from '../repositories/LoanRepository.js';
import type { BookService } from './BookService.js';
import type { UserService } from './UserService.js';
import type { User } from '../User.js';

const LOAN_LIMITS: Record<string, { max: number; message: string }> = {
  STUDENT: { max: 3, message: 'Students max 3 loans' },
  TEACHER: { max: 5, message: 'Teachers max 5 loans' },
  LIBRARIAN: { max: 10, message: 'Librarians max 10 loans' },
  GUEST: { max: 1, message: 'Guests max 1 loan' },
};

export class LoanService {
  constructor(
    private readonly bookService: BookService,
    private readonly userService: UserService,
    private readonly loans: LoanRepository,
  ) {}

  createLoan(isbn: string, userName: string): Loan | null {
    const user = this.userService.findUser(userName);
    const book = this.bookService.findBook(isbn);
    if (book == null || user == null || book.isBorrowed) return null;
    this.assertWithinLimit(user);

    book.borrow(user);
    const loan = new Loan(book, user);
    this.loans.add(loan);
    book.markBorrowed();
    return loan;
  }

  listLoansFor(userName: string): readonly Loan[] | null {
    return this.userService.findUser(userName)?.loans ?? null;
  }

  private assertWithinLimit(user: User): void {
    const limit = LOAN_LIMITS[user.type];
    if (limit != null && user.loans.length >= limit.max) {
      throw new Error(limit.message);
    }
  }
}
