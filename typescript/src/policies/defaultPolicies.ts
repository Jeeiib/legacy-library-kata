import type { LoanPolicy } from './LoanPolicy.js';

export class StudentLoanPolicy implements LoanPolicy {
  readonly userType = 'STUDENT' as const;
  readonly maxLoans = 3;
  readonly refusalMessage = 'Students max 3 loans';
}

export class TeacherLoanPolicy implements LoanPolicy {
  readonly userType = 'TEACHER' as const;
  readonly maxLoans = 5;
  readonly refusalMessage = 'Teachers max 5 loans';
}

export class LibrarianLoanPolicy implements LoanPolicy {
  readonly userType = 'LIBRARIAN' as const;
  readonly maxLoans = 10;
  readonly refusalMessage = 'Librarians max 10 loans';
}

export class GuestLoanPolicy implements LoanPolicy {
  readonly userType = 'GUEST' as const;
  readonly maxLoans = 1;
  readonly refusalMessage = 'Guests max 1 loan';
}

export const defaultLoanPolicies: readonly LoanPolicy[] = [
  new StudentLoanPolicy(),
  new TeacherLoanPolicy(),
  new LibrarianLoanPolicy(),
  new GuestLoanPolicy(),
];
