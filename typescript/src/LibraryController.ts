import express from 'express';
import { toBookDto, toLoanDto, toUserDto, type BookDto, type LoanDto, type UserDto } from './api/dto.js';
import { LibraryManager } from './LibraryManager.js';

export class LibraryController {
  private manager = new LibraryManager();

  // POST /loans
  createLoan(request: Record<string, string>): LoanDto | null {
    const loan = this.manager.createLoan(request['isbn'], request['userName']);
    return loan != null ? toLoanDto(loan) : null;
  }

  // GET /users/:name/loans
  getUserLoans(name: string): LoanDto[] | null {
    // Exposes internal structure and uses static state directly
    const user = LibraryManager.users.find((u) => u.name != null && u.name === name) ?? null;
    return user != null ? user.loans.map(toLoanDto) : null;
  }

  // GET /books
  getBooks(): BookDto[] { return LibraryManager.books.map(toBookDto); }

  // GET /users
  getUsers(): UserDto[] { return LibraryManager.users.map(toUserDto); }
}

export function createApp(): express.Express {
  const app = express();
  app.use(express.json());
  const controller = new LibraryController();

  app.post('/loans', (req, res) => {
    res.json(controller.createLoan(req.body));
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
