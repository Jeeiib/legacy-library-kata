import express from 'express';
import { BookAlreadyBorrowedError, LoanRefusedError, LoanTargetNotFoundError } from './errors.js';
import { toBookDto, toLoanDto, toUserDto, type BookDto, type LoanDto, type UserDto } from './api/dto.js';
import { createServices, type Services } from './composition.js';

export class LibraryController {
  constructor(private readonly services: Pick<Services, 'bookService' | 'userService' | 'loanService'> = createServices()) {}

  // POST /loans
  createLoan(request: Record<string, string>): LoanDto {
    const isbn = request['isbn'];
    const userName = request['userName'];
    const book = this.services.bookService.findBook(isbn);
    if (book == null) throw new LoanTargetNotFoundError(`Book ${isbn} not found`);
    if (this.services.userService.findUser(userName) == null) {
      throw new LoanTargetNotFoundError(`User ${userName} not found`);
    }
    if (book.isBorrowed) throw new BookAlreadyBorrowedError(isbn);
    const loan = this.services.loanService.createLoan(isbn, userName);
    if (loan == null) throw new LoanTargetNotFoundError('Loan could not be created');
    return toLoanDto(loan);
  }

  // GET /users/:name/loans
  getUserLoans(name: string): LoanDto[] | null {
    const loans = this.services.loanService.listLoansFor(name);
    return loans != null ? loans.map(toLoanDto) : null;
  }

  // GET /books
  getBooks(): BookDto[] { return this.services.bookService.listBooks().map(toBookDto); }

  // GET /users
  getUsers(): UserDto[] { return this.services.userService.listUsers().map(toUserDto); }
}

export function createApp(controller: LibraryController = new LibraryController(createServices())): express.Express {
  const app = express();
  app.use(express.json());

  app.post('/loans', (req, res) => {
    try {
      res.json(controller.createLoan(req.body));
    } catch (error) {
      if (error instanceof LoanTargetNotFoundError) {
        res.status(404).json({ error: error.message });
      } else if (error instanceof BookAlreadyBorrowedError) {
        res.status(409).json({ error: error.message });
      } else if (error instanceof LoanRefusedError) {
        res.status(422).json({ error: error.message });
      } else {
        throw error;
      }
    }
  });
  app.get('/users/:name/loans', (req, res) => {
    const loans = controller.getUserLoans(req.params.name);
    if (loans == null) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(loans);
  });
  app.get('/books', (req, res) => {
    res.json(controller.getBooks());
  });
  app.get('/users', (req, res) => {
    res.json(controller.getUsers());
  });

  return app;
}
