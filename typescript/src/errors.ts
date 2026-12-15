// Emprunt refusé par une règle métier (limite dépassée, livre non empruntable).
export class LoanRefusedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LoanRefusedError';
  }
}
