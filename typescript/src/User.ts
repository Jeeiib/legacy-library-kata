import type { Loan } from './Loan.js';

export class User {
  name!: string;
  type!: string; // STUDENT, TEACHER, LIBRARIAN, etc.
  loans: Loan[] = [];

  notes?: string;
}
