import { EBook } from '../EBook.js';
import type { Book } from '../Book.js';
import type { Loan } from '../Loan.js';
import type { User } from '../User.js';

export interface BookDto {
  title: string;
  author: string;
  isbn: string;
  isBorrowed: boolean;
  format?: string;
}

export interface LoanUserDto {
  name: string;
  type: string;
  notes?: string;
}

export interface UserDto extends LoanUserDto {
  loans: LoanDto[];
}

export interface LoanDto {
  book: BookDto;
  user: LoanUserDto;
  loanDate: string;
  dueDate: string;
}

const isoDay = (date: Date): string => date.toISOString().slice(0, 10);

export function toBookDto(book: Book): BookDto {
  const dto: BookDto = { title: book.title, author: book.author, isbn: book.isbn, isBorrowed: book.isBorrowed };
  if (book instanceof EBook) dto.format = book.format;
  return dto;
}

// Le DTO d'un emprunt ne reprend pas les emprunts de l'utilisateur : pas de boucle user -> loans -> user.
export function toLoanDto(loan: Loan): LoanDto {
  return {
    book: toBookDto(loan.book),
    user: { name: loan.user.name, type: loan.user.type, notes: loan.user.notes },
    loanDate: isoDay(loan.loanDate),
    dueDate: isoDay(loan.dueDate),
  };
}

export function toUserDto(user: User): UserDto {
  return { name: user.name, type: user.type, notes: user.notes, loans: user.loans.map(toLoanDto) };
}
