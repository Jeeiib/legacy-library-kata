import { ConsoleNotifier, type LoanListener } from './LoanListener.js';
import { seededDatabase, type InMemoryDatabase } from './InMemoryDatabase.js';
import { Calculator } from './Calculator.js';
import { defaultLoanPolicies } from './policies/defaultPolicies.js';
import { InMemoryLoanPolicyRegistry } from './policies/LoanPolicy.js';
import { InMemoryBookRepository } from './repositories/BookRepository.js';
import { InMemoryLoanRepository } from './repositories/LoanRepository.js';
import { InMemoryUserRepository } from './repositories/UserRepository.js';
import { BookService } from './services/BookService.js';
import { FineService } from './services/FineService.js';
import { LoanService } from './services/LoanService.js';
import { ReservationService } from './services/ReservationService.js';
import { UserService } from './services/UserService.js';

export interface Services {
  bookService: BookService;
  userService: UserService;
  loanService: LoanService;
  reservationService: ReservationService;
  fineService: FineService;
  calculator: Calculator;
}

// Point unique d'assemblage des dépendances.
export interface ServiceOptions {
  database?: InMemoryDatabase;
  random?: () => number;
  listeners?: readonly LoanListener[];
}

export function createServices(
  { database = seededDatabase(), random = () => Math.random(), listeners = [new ConsoleNotifier()] }: ServiceOptions = {},
): Services {
  const bookService = new BookService(new InMemoryBookRepository(database));
  const userService = new UserService(new InMemoryUserRepository(database));
  return {
    bookService,
    userService,
    loanService: new LoanService(bookService, userService, new InMemoryLoanRepository(database), new InMemoryLoanPolicyRegistry(defaultLoanPolicies), listeners),
    reservationService: new ReservationService(bookService, userService),
    fineService: new FineService(random),
    calculator: new Calculator(),
  };
}
