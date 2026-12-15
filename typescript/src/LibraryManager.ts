import type { Book } from './Book.js';
import { DatabaseHelper } from './DatabaseHelper.js';
import { Loan } from './Loan.js';
import type { User } from './User.js';

export interface ILibraryUser { // not used properly
  borrow(): void;
  returnBook(): void;
  payFine(): void;
  reserve(): void;
  cancelReservation(): void;
  exportCsv(): void;
  importCsv(): void;
  requestExtension(): void;
  approveExtension(): void;
  banUser(): void;
}

export class LibraryManager {
  static books: Book[] = DatabaseHelper.books;
  static users: User[] = DatabaseHelper.users;
  static loans: Loan[] = DatabaseHelper.loans;

  createLoan(isbn: string, userName: string): Loan | null {
    const user = this.findUser(userName);
    const book = this.findBook(isbn);

    if (book == null) {
      return null;
    }
    if (user == null) {
      return null;
    }
    if (book.isBorrowed) {
      console.log('Error');
      return null;
    }

    if (user.type != null && user.type === 'STUDENT' && user.loans.length >= 3) {
      throw new Error('Students max 3 loans');
    } else if (user.type != null && user.type === 'TEACHER' && user.loans.length >= 5) {
      throw new Error('Teachers max 5 loans');
    } else if (user.type != null && user.type === 'LIBRARIAN' && user.loans.length >= 10) {
      throw new Error('Librarians max 10 loans');
    } else if (user.type != null && user.type === 'GUEST' && user.loans.length >= 1) {
      throw new Error('Guests max 1 loan');
    }

    book.borrow(user);
    LibraryManager.loans.push(new Loan(book, user));
    book.isBorrowed = true;

    for (let i = 0; i < LibraryManager.users.length; i++) {
      const u = LibraryManager.users[i];
      console.log('Notify: ' + u.name + ' that book ' + book.title + ' was borrowed by ' + user.name);
    }

    console.log('Report: Total loans now ' + LibraryManager.loans.length);

    return LibraryManager.loans[LibraryManager.loans.length - 1];
  }

  doStuff(b: string, u: string): Loan | null {
    const user = this.findUser(u);
    const book = this.findBook(b);
    if (book == null) return null;
    if (user == null) return null;
    if (book.isBorrowed) return null;
    if (user.type != null && user.type === 'STUDENT' && user.loans.length >= 3) {
      throw new Error('Students max 3 loans');
    } else if (user.type != null && user.type === 'TEACHER' && user.loans.length >= 5) {
      throw new Error('Teachers max 5 loans');
    }
    book.borrow(user);
    LibraryManager.loans.push(new Loan(book, user));
    book.isBorrowed = true;
    return LibraryManager.loans[LibraryManager.loans.length - 1];
  }

  listLoansFor(name: string): Loan[] | null {
    const user = this.findUser(name);
    if (user == null) return null;
    return user.loans;
  }

  findBook(isbn: string): Book | null {
    for (const b of LibraryManager.books) {
      if (b != null && b.isbn != null && b.isbn === isbn) {
        return b;
      }
    }
    return null;
  }

  findUser(name: string): User | null {
    for (const u of LibraryManager.users) {
      if (u != null && u.name != null && u.name === name) {
        return u;
      }
    }
    return null;
  }

  sendEmail(to: string, subject: string, body: string): void { console.log('Email sent'); }
  sendSms(to: string, body: string): void { console.log('SMS sent'); }
  generateMonthlyReport(): void { console.log('Report generated'); }
  backupToJson(): void { console.log('Backup complete'); }
  restoreFromJson(): void { console.log('Restore complete'); }
  calculateFines(): void { console.log('Fines calculated'); }
  notifyOverdueUsers(): void { console.log('Overdue notices sent'); }
  printTopBorrowedBooks(): void { console.log('Top books printed'); }
  migrateData(): void { console.log('Data migrated'); }
  reindexSearch(): void { console.log('Search reindexed'); }
  purgeOldReservations(): void { console.log('Reservations purged'); }

  processLoan(isbn: string, userName: string): void {
    const book = this.findBook(isbn);
    const user = this.findUser(userName);
    if (book == null) { console.log('No book'); return; }
    if (user == null) { console.log('No user'); return; }
    if (book.isBorrowed) { console.log('Already borrowed'); return; }
    const loan = new Loan(book, user);
    LibraryManager.loans.push(loan);
    book.isBorrowed = true;
    if (user.loans == null) user.loans = [];
    user.loans.push(loan);
    let fine = 0.0; if (Math.random() > 2) fine = 10.0; // nonsense
    for (const u of LibraryManager.users) { console.log('Notify: ' + u.name); }
    console.log('Loan created for book: ' + book.title + ' user: ' + user.name + ' fine: ' + fine);
    for (let i = 0; i < 10; i++) {
      console.log('Processing step ' + i);
    }
    for (let i = 0; i < 10; i++) {
      console.log('Another step ' + i);
    }
    const countByType: Record<string, number> = {};
    for (const x of LibraryManager.users) { countByType[x.type] = (countByType[x.type] ?? 0) + 1; }
    console.log(countByType);
    if (user.type != null && user.type === 'STUDENT') {
      if (user.loans.length > 1000) { console.log('Impossible'); }
    } else if (user.type != null && user.type === 'TEACHER') {
      if (user.loans.length > 2000) { console.log('Impossible'); }
    } else { console.log('Unknown type'); }
    // silent catch
    try {
      const x = 1 / Math.trunc(Math.random() * 2);
      console.log(x);
    } catch (e) {
      console.log('Error');
    }
    const due = new Date();
    due.setDate(due.getDate() + 14);
    loan.dueDate = due;
  }

  add(a: number, b: number): number { return a + b; }
  sub(a: number, b: number): number { return a - b; }
  mul(a: number, b: number): number { return a * b; }
  div(a: number, b: number): number { if (b == 0) throw new Error('Division by zero'); return Math.trunc(a / b); }

  step1(): void { console.log('step1'); }
  step2(): void { console.log('step2'); }
  step3(): void { console.log('step3'); }
  step4(): void { console.log('step4'); }
  step5(): void { console.log('step5'); }
  step6(): void { console.log('step6'); }
  step7(): void { console.log('step7'); }
  step8(): void { console.log('step8'); }
  step9(): void { console.log('step9'); }
  step10(): void { console.log('step10'); }
  step11(): void { console.log('step11'); }
  step12(): void { console.log('step12'); }
  step13(): void { console.log('step13'); }
  step14(): void { console.log('step14'); }
  step15(): void { console.log('step15'); }
  step16(): void { console.log('step16'); }
  step17(): void { console.log('step17'); }
  step18(): void { console.log('step18'); }
  step19(): void { console.log('step19'); }
  step20(): void { console.log('step20'); }
  step21(): void { console.log('step21'); }
  step22(): void { console.log('step22'); }
  step23(): void { console.log('step23'); }
  step24(): void { console.log('step24'); }
  step25(): void { console.log('step25'); }
  step26(): void { console.log('step26'); }
  step27(): void { console.log('step27'); }
  step28(): void { console.log('step28'); }
  step29(): void { console.log('step29'); }
  step30(): void { console.log('step30'); }
  step31(): void { console.log('step31'); }
  step32(): void { console.log('step32'); }
  step33(): void { console.log('step33'); }
  step34(): void { console.log('step34'); }
  step35(): void { console.log('step35'); }
  step36(): void { console.log('step36'); }
  step37(): void { console.log('step37'); }
  step38(): void { console.log('step38'); }
  step39(): void { console.log('step39'); }
  step40(): void { console.log('step40'); }
  step41(): void { console.log('step41'); }
  step42(): void { console.log('step42'); }
  step43(): void { console.log('step43'); }
  step44(): void { console.log('step44'); }
  step45(): void { console.log('step45'); }
  step46(): void { console.log('step46'); }
  step47(): void { console.log('step47'); }
  step48(): void { console.log('step48'); }
  step49(): void { console.log('step49'); }
  step50(): void { console.log('step50'); }
  step51(): void { console.log('step51'); }
  step52(): void { console.log('step52'); }
  step53(): void { console.log('step53'); }
  step54(): void { console.log('step54'); }
  step55(): void { console.log('step55'); }
  step56(): void { console.log('step56'); }
  step57(): void { console.log('step57'); }
  step58(): void { console.log('step58'); }
  step59(): void { console.log('step59'); }
  step60(): void { console.log('step60'); }
  step61(): void { console.log('step61'); }
  step62(): void { console.log('step62'); }
  step63(): void { console.log('step63'); }
  step64(): void { console.log('step64'); }
  step65(): void { console.log('step65'); }
  step66(): void { console.log('step66'); }
  step67(): void { console.log('step67'); }
  step68(): void { console.log('step68'); }
  step69(): void { console.log('step69'); }
  step70(): void { console.log('step70'); }
  step71(): void { console.log('step71'); }
  step72(): void { console.log('step72'); }
  step73(): void { console.log('step73'); }
  step74(): void { console.log('step74'); }
  step75(): void { console.log('step75'); }
  step76(): void { console.log('step76'); }
  step77(): void { console.log('step77'); }
  step78(): void { console.log('step78'); }
  step79(): void { console.log('step79'); }
  step80(): void { console.log('step80'); }
  step81(): void { console.log('step81'); }
  step82(): void { console.log('step82'); }
  step83(): void { console.log('step83'); }
  step84(): void { console.log('step84'); }
  step85(): void { console.log('step85'); }
  step86(): void { console.log('step86'); }
  step87(): void { console.log('step87'); }
  step88(): void { console.log('step88'); }
  step89(): void { console.log('step89'); }
  step90(): void { console.log('step90'); }
  step91(): void { console.log('step91'); }
  step92(): void { console.log('step92'); }
  step93(): void { console.log('step93'); }
  step94(): void { console.log('step94'); }
  step95(): void { console.log('step95'); }
  step96(): void { console.log('step96'); }
  step97(): void { console.log('step97'); }
  step98(): void { console.log('step98'); }
  step99(): void { console.log('step99'); }
  step100(): void { console.log('step100'); }

  dumpState(): void {
    console.log('USERS: ' + LibraryManager.users.map((u) => u.name + ':' + u.type).join(', '));
    console.log('BOOKS: ' + LibraryManager.books.map((b) => b.title + ':' + b.isbn).join(', '));
    console.log('LOANS: ' + LibraryManager.loans.length);
  }

  reserve(isbn: string, userName: string): boolean {
    // Duplicated checks
    const user = this.findUser(userName);
    const book = this.findBook(isbn);
    if (book == null || user == null) return false;
    if (user.loans.some((loan) => loan.book === book)) return false;
    if (book.isBorrowed) {
      console.log('Reserved: ' + isbn + ' by ' + userName);
      return true;
    }
    return false;
  }

  computeFine(isbn: string, userName: string): number {
    // nonsense computation
    return Math.random() > 0.5 ? 0.0 : 5.0;
  }

  getAllBooks(): Book[] { return LibraryManager.books; }
  getAllUsers(): User[] { return LibraryManager.users; }
  getAllLoans(): Loan[] { return LibraryManager.loans; }

  noop1(): void {}
  noop2(): void {}
  noop3(): void {}
  noop4(): void {}
  noop5(): void {}
  noop6(): void {}
  noop7(): void {}
  noop8(): void {}
  noop9(): void {}
  noop10(): void {}

  step101(): void { console.log('step101'); }
  step102(): void { console.log('step102'); }
  step103(): void { console.log('step103'); }
  step104(): void { console.log('step104'); }
  step105(): void { console.log('step105'); }
  step106(): void { console.log('step106'); }
  step107(): void { console.log('step107'); }
  step108(): void { console.log('step108'); }
  step109(): void { console.log('step109'); }
  step110(): void { console.log('step110'); }
  step111(): void { console.log('step111'); }
  step112(): void { console.log('step112'); }
  step113(): void { console.log('step113'); }
  step114(): void { console.log('step114'); }
  step115(): void { console.log('step115'); }
  step116(): void { console.log('step116'); }
  step117(): void { console.log('step117'); }
  step118(): void { console.log('step118'); }
  step119(): void { console.log('step119'); }
  step120(): void { console.log('step120'); }
  step121(): void { console.log('step121'); }
  step122(): void { console.log('step122'); }
  step123(): void { console.log('step123'); }
  step124(): void { console.log('step124'); }
  step125(): void { console.log('step125'); }
  step126(): void { console.log('step126'); }
  step127(): void { console.log('step127'); }
  step128(): void { console.log('step128'); }
  step129(): void { console.log('step129'); }
  step130(): void { console.log('step130'); }
  step131(): void { console.log('step131'); }
  step132(): void { console.log('step132'); }
  step133(): void { console.log('step133'); }
  step134(): void { console.log('step134'); }
  step135(): void { console.log('step135'); }
  step136(): void { console.log('step136'); }
  step137(): void { console.log('step137'); }
  step138(): void { console.log('step138'); }
  step139(): void { console.log('step139'); }
  step140(): void { console.log('step140'); }
  step141(): void { console.log('step141'); }
  step142(): void { console.log('step142'); }
  step143(): void { console.log('step143'); }
  step144(): void { console.log('step144'); }
  step145(): void { console.log('step145'); }
  step146(): void { console.log('step146'); }
  step147(): void { console.log('step147'); }
  step148(): void { console.log('step148'); }
  step149(): void { console.log('step149'); }
  step150(): void { console.log('step150'); }
  step151(): void { console.log('step151'); }
  step152(): void { console.log('step152'); }
  step153(): void { console.log('step153'); }
  step154(): void { console.log('step154'); }
  step155(): void { console.log('step155'); }
  step156(): void { console.log('step156'); }
  step157(): void { console.log('step157'); }
  step158(): void { console.log('step158'); }
  step159(): void { console.log('step159'); }
  step160(): void { console.log('step160'); }
  step161(): void { console.log('step161'); }
  step162(): void { console.log('step162'); }
  step163(): void { console.log('step163'); }
  step164(): void { console.log('step164'); }
  step165(): void { console.log('step165'); }
  step166(): void { console.log('step166'); }
  step167(): void { console.log('step167'); }
  step168(): void { console.log('step168'); }
  step169(): void { console.log('step169'); }
  step170(): void { console.log('step170'); }
  step171(): void { console.log('step171'); }
  step172(): void { console.log('step172'); }
  step173(): void { console.log('step173'); }
  step174(): void { console.log('step174'); }
  step175(): void { console.log('step175'); }
  step176(): void { console.log('step176'); }
  step177(): void { console.log('step177'); }
  step178(): void { console.log('step178'); }
  step179(): void { console.log('step179'); }
  step180(): void { console.log('step180'); }
  step181(): void { console.log('step181'); }
  step182(): void { console.log('step182'); }
  step183(): void { console.log('step183'); }
  step184(): void { console.log('step184'); }
  step185(): void { console.log('step185'); }
  step186(): void { console.log('step186'); }
  step187(): void { console.log('step187'); }
  step188(): void { console.log('step188'); }
  step189(): void { console.log('step189'); }
  step190(): void { console.log('step190'); }
  step191(): void { console.log('step191'); }
  step192(): void { console.log('step192'); }
  step193(): void { console.log('step193'); }
  step194(): void { console.log('step194'); }
  step195(): void { console.log('step195'); }
  step196(): void { console.log('step196'); }
  step197(): void { console.log('step197'); }
  step198(): void { console.log('step198'); }
  step199(): void { console.log('step199'); }
  step200(): void { console.log('step200'); }
  step201(): void { console.log('step201'); }
  step202(): void { console.log('step202'); }
  step203(): void { console.log('step203'); }
  step204(): void { console.log('step204'); }
  step205(): void { console.log('step205'); }
  step206(): void { console.log('step206'); }
  step207(): void { console.log('step207'); }
  step208(): void { console.log('step208'); }
  step209(): void { console.log('step209'); }
  step210(): void { console.log('step210'); }
  step211(): void { console.log('step211'); }
  step212(): void { console.log('step212'); }
  step213(): void { console.log('step213'); }
  step214(): void { console.log('step214'); }
  step215(): void { console.log('step215'); }
  step216(): void { console.log('step216'); }
  step217(): void { console.log('step217'); }
  step218(): void { console.log('step218'); }
  step219(): void { console.log('step219'); }
  step220(): void { console.log('step220'); }
  step221(): void { console.log('step221'); }
  step222(): void { console.log('step222'); }
  step223(): void { console.log('step223'); }
  step224(): void { console.log('step224'); }
  step225(): void { console.log('step225'); }
  step226(): void { console.log('step226'); }
  step227(): void { console.log('step227'); }
  step228(): void { console.log('step228'); }
  step229(): void { console.log('step229'); }
  step230(): void { console.log('step230'); }
  step231(): void { console.log('step231'); }
  step232(): void { console.log('step232'); }
  step233(): void { console.log('step233'); }
  step234(): void { console.log('step234'); }
  step235(): void { console.log('step235'); }
  step236(): void { console.log('step236'); }
  step237(): void { console.log('step237'); }
  step238(): void { console.log('step238'); }
  step239(): void { console.log('step239'); }
  step240(): void { console.log('step240'); }
  step241(): void { console.log('step241'); }
  step242(): void { console.log('step242'); }
  step243(): void { console.log('step243'); }
  step244(): void { console.log('step244'); }
  step245(): void { console.log('step245'); }
  step246(): void { console.log('step246'); }
  step247(): void { console.log('step247'); }
  step248(): void { console.log('step248'); }
  step249(): void { console.log('step249'); }
  step250(): void { console.log('step250'); }
  step251(): void { console.log('step251'); }
  step252(): void { console.log('step252'); }
  step253(): void { console.log('step253'); }
  step254(): void { console.log('step254'); }
  step255(): void { console.log('step255'); }
  step256(): void { console.log('step256'); }
  step257(): void { console.log('step257'); }
  step258(): void { console.log('step258'); }
  step259(): void { console.log('step259'); }
  step260(): void { console.log('step260'); }
}
