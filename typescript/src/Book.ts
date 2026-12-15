export class Book {
  private borrowed = false;

  constructor(
    private readonly _title: string,
    private readonly _author: string,
    private readonly _isbn: string,
  ) {}

  get title(): string { return this._title; }
  get author(): string { return this._author; }
  get isbn(): string { return this._isbn; }
  get isBorrowed(): boolean { return this.borrowed; }

  // Un livre papier peut être prêté ; les sous-types numériques le refusent.
  isLendable(): boolean { return true; }

  markBorrowed(): void {
    this.borrowed = true;
  }
}
