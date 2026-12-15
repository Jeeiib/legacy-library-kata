// Emprunt refusé par une règle métier (limite dépassée, livre non empruntable).
export class LoanRefusedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LoanRefusedError';
  }
}

// Livre ou utilisateur introuvable lors d'une demande d'emprunt.
export class LoanTargetNotFoundError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LoanTargetNotFoundError';
  }
}

export class BookAlreadyBorrowedError extends Error {
  constructor(isbn: string) {
    super(`Book ${isbn} is already borrowed`);
    this.name = 'BookAlreadyBorrowedError';
  }
}
