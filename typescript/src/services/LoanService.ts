import type { LoanListener } from '../LoanListener.js';
import { LoanRefusedError } from '../errors.js';
import { Loan } from '../Loan.js';
import type { LoanRepository } from '../repositories/LoanRepository.js';
import type { LoanPolicyRegistry } from '../policies/LoanPolicy.js';
import type { BookService } from './BookService.js';
import type { UserService } from './UserService.js';
import type { Borrower } from '../Borrower.js';

export class LoanService {
  constructor(
    private readonly bookService: BookService,
    private readonly userService: UserService,
    private readonly loans: LoanRepository,
    private readonly policies: LoanPolicyRegistry,
    private readonly listeners: readonly LoanListener[] = [],
  ) {}

  createLoan(isbn: string, userName: string): Loan | null {
    const user = this.userService.findUser(userName);
    const book = this.bookService.findBook(isbn);
    if (book == null || user == null || book.isBorrowed) return null;
    this.assertWithinLimit(user);
    if (!book.isLendable()) throw new LoanRefusedError('Cannot borrow EBooks!');

    const loan = new Loan(book, user);
    book.markBorrowed();
    user.addLoan(loan);
    this.loans.add(loan);
    this.listeners.forEach((listener) => listener.onBookBorrowed(book, user));
    return loan;
  }

  listLoansFor(userName: string): readonly Loan[] | null {
    return this.userService.findUser(userName)?.loans ?? null;
  }

  private assertWithinLimit(user: Borrower): void {
    const policy = this.policies.forUserType(user.type);
    if (policy != null && user.loans.length >= policy.maxLoans) {
      throw new LoanRefusedError(policy.refusalMessage);
    }
  }
}
