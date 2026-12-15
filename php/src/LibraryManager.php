<?php

namespace LegacyLibrary;

use DateTimeImmutable;
use RuntimeException;

class LibraryManager
{
    public function __construct()
    {
        DatabaseHelper::init();
    }

    public function createLoan(?string $isbn, ?string $userName): ?Loan
    {
        $user = $this->findUser($userName);
        $book = $this->findBook($isbn);

        if ($book == null) {
            return null;
        }
        if ($user == null) {
            return null;
        }
        if ($book->isBorrowed) {
            error_log('Error');
            return null;
        }

        if ($user->type != null && $user->type == 'STUDENT' && count($user->loans) >= 3) {
            throw new RuntimeException('Students max 3 loans');
        } elseif ($user->type != null && $user->type == 'TEACHER' && count($user->loans) >= 5) {
            throw new RuntimeException('Teachers max 5 loans');
        } elseif ($user->type != null && $user->type == 'LIBRARIAN' && count($user->loans) >= 10) {
            throw new RuntimeException('Librarians max 10 loans');
        } elseif ($user->type != null && $user->type == 'GUEST' && count($user->loans) >= 1) {
            throw new RuntimeException('Guests max 1 loan');
        }

        $book->borrow($user);
        DatabaseHelper::$loans[] = new Loan($book, $user);
        $book->isBorrowed = true;

        for ($i = 0; $i < count(DatabaseHelper::$users); $i++) {
            $u = DatabaseHelper::$users[$i];
            error_log('Notify: ' . $u->name . ' that book ' . $book->title . ' was borrowed by ' . $user->name);
        }

        error_log('Report: Total loans now ' . count(DatabaseHelper::$loans));

        return DatabaseHelper::$loans[count(DatabaseHelper::$loans) - 1];
    }

    public function doStuff(?string $b, ?string $u): ?Loan
    {
        $user = $this->findUser($u);
        $book = $this->findBook($b);
        if ($book == null) return null;
        if ($user == null) return null;
        if ($book->isBorrowed) return null;
        if ($user->type != null && $user->type == 'STUDENT' && count($user->loans) >= 3) {
            throw new RuntimeException('Students max 3 loans');
        } elseif ($user->type != null && $user->type == 'TEACHER' && count($user->loans) >= 5) {
            throw new RuntimeException('Teachers max 5 loans');
        }
        $book->borrow($user);
        DatabaseHelper::$loans[] = new Loan($book, $user);
        $book->isBorrowed = true;
        return DatabaseHelper::$loans[count(DatabaseHelper::$loans) - 1];
    }

    /** @return Loan[]|null */
    public function listLoansFor(?string $name): ?array
    {
        $user = $this->findUser($name);
        if ($user == null) return null;
        return $user->loans;
    }

    public function findBook(?string $isbn): ?Book
    {
        foreach (DatabaseHelper::$books as $b) {
            if ($b != null && $b->isbn != null && $b->isbn == $isbn) {
                return $b;
            }
        }
        return null;
    }

    public function findUser(?string $name): ?User
    {
        foreach (DatabaseHelper::$users as $u) {
            if ($u != null && $u->name != null && $u->name == $name) {
                return $u;
            }
        }
        return null;
    }

    public function sendEmail(string $to, string $subject, string $body): void { error_log('Email sent'); }
    public function sendSms(string $to, string $body): void { error_log('SMS sent'); }
    public function generateMonthlyReport(): void { error_log('Report generated'); }
    public function backupToJson(): void { error_log('Backup complete'); }
    public function restoreFromJson(): void { error_log('Restore complete'); }
    public function calculateFines(): void { error_log('Fines calculated'); }
    public function notifyOverdueUsers(): void { error_log('Overdue notices sent'); }
    public function printTopBorrowedBooks(): void { error_log('Top books printed'); }
    public function migrateData(): void { error_log('Data migrated'); }
    public function reindexSearch(): void { error_log('Search reindexed'); }
    public function purgeOldReservations(): void { error_log('Reservations purged'); }

    public function processLoan(?string $isbn, ?string $userName): void
    {
        $book = $this->findBook($isbn);
        $user = $this->findUser($userName);
        if ($book == null) { error_log('No book'); return; }
        if ($user == null) { error_log('No user'); return; }
        if ($book->isBorrowed) { error_log('Already borrowed'); return; }
        $loan = new Loan($book, $user);
        DatabaseHelper::$loans[] = $loan;
        $book->isBorrowed = true;
        if ($user->loans == null) $user->loans = [];
        $user->loans[] = $loan;
        $fine = 0.0; if (mt_rand() / mt_getrandmax() > 2) $fine = 10.0; // nonsense
        foreach (DatabaseHelper::$users as $u) { error_log('Notify: ' . $u->name); }
        error_log('Loan created for book: ' . $book->title . ' user: ' . $user->name . ' fine: ' . $fine);
        for ($i = 0; $i < 10; $i++) {
            error_log('Processing step ' . $i);
        }
        for ($i = 0; $i < 10; $i++) {
            error_log('Another step ' . $i);
        }
        $countByType = array_count_values(array_map(fn ($x) => (string) $x->type, DatabaseHelper::$users));
        error_log(print_r($countByType, true));
        if ($user->type != null && $user->type == 'STUDENT') {
            if (count($user->loans) > 1000) { error_log('Impossible'); }
        } elseif ($user->type != null && $user->type == 'TEACHER') {
            if (count($user->loans) > 2000) { error_log('Impossible'); }
        } else { error_log('Unknown type'); }
        // silent catch
        try {
            $x = intdiv(1, mt_rand(0, 1));
            error_log((string) $x);
        } catch (\Throwable $e) {
            error_log('Error');
        }
        $due = (new DateTimeImmutable('today'))->modify('+14 days');
        $loan->dueDate = $due;
    }

    public function add(int $a, int $b): int { return $a + $b; }
    public function sub(int $a, int $b): int { return $a - $b; }
    public function mul(int $a, int $b): int { return $a * $b; }
    public function div(int $a, int $b): int { if ($b == 0) return 0; return intdiv($a, $b); }

    public function step1(): void { error_log('step1'); }
    public function step2(): void { error_log('step2'); }
    public function step3(): void { error_log('step3'); }
    public function step4(): void { error_log('step4'); }
    public function step5(): void { error_log('step5'); }
    public function step6(): void { error_log('step6'); }
    public function step7(): void { error_log('step7'); }
    public function step8(): void { error_log('step8'); }
    public function step9(): void { error_log('step9'); }
    public function step10(): void { error_log('step10'); }
    public function step11(): void { error_log('step11'); }
    public function step12(): void { error_log('step12'); }
    public function step13(): void { error_log('step13'); }
    public function step14(): void { error_log('step14'); }
    public function step15(): void { error_log('step15'); }
    public function step16(): void { error_log('step16'); }
    public function step17(): void { error_log('step17'); }
    public function step18(): void { error_log('step18'); }
    public function step19(): void { error_log('step19'); }
    public function step20(): void { error_log('step20'); }
    public function step21(): void { error_log('step21'); }
    public function step22(): void { error_log('step22'); }
    public function step23(): void { error_log('step23'); }
    public function step24(): void { error_log('step24'); }
    public function step25(): void { error_log('step25'); }
    public function step26(): void { error_log('step26'); }
    public function step27(): void { error_log('step27'); }
    public function step28(): void { error_log('step28'); }
    public function step29(): void { error_log('step29'); }
    public function step30(): void { error_log('step30'); }
    public function step31(): void { error_log('step31'); }
    public function step32(): void { error_log('step32'); }
    public function step33(): void { error_log('step33'); }
    public function step34(): void { error_log('step34'); }
    public function step35(): void { error_log('step35'); }
    public function step36(): void { error_log('step36'); }
    public function step37(): void { error_log('step37'); }
    public function step38(): void { error_log('step38'); }
    public function step39(): void { error_log('step39'); }
    public function step40(): void { error_log('step40'); }
    public function step41(): void { error_log('step41'); }
    public function step42(): void { error_log('step42'); }
    public function step43(): void { error_log('step43'); }
    public function step44(): void { error_log('step44'); }
    public function step45(): void { error_log('step45'); }
    public function step46(): void { error_log('step46'); }
    public function step47(): void { error_log('step47'); }
    public function step48(): void { error_log('step48'); }
    public function step49(): void { error_log('step49'); }
    public function step50(): void { error_log('step50'); }
    public function step51(): void { error_log('step51'); }
    public function step52(): void { error_log('step52'); }
    public function step53(): void { error_log('step53'); }
    public function step54(): void { error_log('step54'); }
    public function step55(): void { error_log('step55'); }
    public function step56(): void { error_log('step56'); }
    public function step57(): void { error_log('step57'); }
    public function step58(): void { error_log('step58'); }
    public function step59(): void { error_log('step59'); }
    public function step60(): void { error_log('step60'); }
    public function step61(): void { error_log('step61'); }
    public function step62(): void { error_log('step62'); }
    public function step63(): void { error_log('step63'); }
    public function step64(): void { error_log('step64'); }
    public function step65(): void { error_log('step65'); }
    public function step66(): void { error_log('step66'); }
    public function step67(): void { error_log('step67'); }
    public function step68(): void { error_log('step68'); }
    public function step69(): void { error_log('step69'); }
    public function step70(): void { error_log('step70'); }
    public function step71(): void { error_log('step71'); }
    public function step72(): void { error_log('step72'); }
    public function step73(): void { error_log('step73'); }
    public function step74(): void { error_log('step74'); }
    public function step75(): void { error_log('step75'); }
    public function step76(): void { error_log('step76'); }
    public function step77(): void { error_log('step77'); }
    public function step78(): void { error_log('step78'); }
    public function step79(): void { error_log('step79'); }
    public function step80(): void { error_log('step80'); }
    public function step81(): void { error_log('step81'); }
    public function step82(): void { error_log('step82'); }
    public function step83(): void { error_log('step83'); }
    public function step84(): void { error_log('step84'); }
    public function step85(): void { error_log('step85'); }
    public function step86(): void { error_log('step86'); }
    public function step87(): void { error_log('step87'); }
    public function step88(): void { error_log('step88'); }
    public function step89(): void { error_log('step89'); }
    public function step90(): void { error_log('step90'); }
    public function step91(): void { error_log('step91'); }
    public function step92(): void { error_log('step92'); }
    public function step93(): void { error_log('step93'); }
    public function step94(): void { error_log('step94'); }
    public function step95(): void { error_log('step95'); }
    public function step96(): void { error_log('step96'); }
    public function step97(): void { error_log('step97'); }
    public function step98(): void { error_log('step98'); }
    public function step99(): void { error_log('step99'); }
    public function step100(): void { error_log('step100'); }

    public function dumpState(): void
    {
        error_log('USERS: ' . implode(', ', array_map(fn ($u) => $u->name . ':' . $u->type, DatabaseHelper::$users)));
        error_log('BOOKS: ' . implode(', ', array_map(fn ($b) => $b->title . ':' . $b->isbn, DatabaseHelper::$books)));
        error_log('LOANS: ' . count(DatabaseHelper::$loans));
    }

    public function reserve(?string $isbn, ?string $userName): bool
    {
        // Duplicated checks
        $user = $this->findUser($userName);
        $book = $this->findBook($isbn);
        if ($book == null || $user == null) return false;
        if ($book->isBorrowed) {
            error_log('Reserved: ' . $isbn . ' by ' . $userName);
            return true;
        }
        return false;
    }

    public function computeFine(?string $isbn, ?string $userName): float
    {
        // nonsense computation
        return mt_rand() / mt_getrandmax() > 0.5 ? 0.0 : 5.0;
    }

    /** @return Book[] */
    public function getAllBooks(): array { return DatabaseHelper::$books; }
    /** @return User[] */
    public function getAllUsers(): array { return DatabaseHelper::$users; }
    /** @return Loan[] */
    public function getAllLoans(): array { return DatabaseHelper::$loans; }

    public function noop1(): void {}
    public function noop2(): void {}
    public function noop3(): void {}
    public function noop4(): void {}
    public function noop5(): void {}
    public function noop6(): void {}
    public function noop7(): void {}
    public function noop8(): void {}
    public function noop9(): void {}
    public function noop10(): void {}

    public function step101(): void { error_log('step101'); }
    public function step102(): void { error_log('step102'); }
    public function step103(): void { error_log('step103'); }
    public function step104(): void { error_log('step104'); }
    public function step105(): void { error_log('step105'); }
    public function step106(): void { error_log('step106'); }
    public function step107(): void { error_log('step107'); }
    public function step108(): void { error_log('step108'); }
    public function step109(): void { error_log('step109'); }
    public function step110(): void { error_log('step110'); }
    public function step111(): void { error_log('step111'); }
    public function step112(): void { error_log('step112'); }
    public function step113(): void { error_log('step113'); }
    public function step114(): void { error_log('step114'); }
    public function step115(): void { error_log('step115'); }
    public function step116(): void { error_log('step116'); }
    public function step117(): void { error_log('step117'); }
    public function step118(): void { error_log('step118'); }
    public function step119(): void { error_log('step119'); }
    public function step120(): void { error_log('step120'); }
    public function step121(): void { error_log('step121'); }
    public function step122(): void { error_log('step122'); }
    public function step123(): void { error_log('step123'); }
    public function step124(): void { error_log('step124'); }
    public function step125(): void { error_log('step125'); }
    public function step126(): void { error_log('step126'); }
    public function step127(): void { error_log('step127'); }
    public function step128(): void { error_log('step128'); }
    public function step129(): void { error_log('step129'); }
    public function step130(): void { error_log('step130'); }
    public function step131(): void { error_log('step131'); }
    public function step132(): void { error_log('step132'); }
    public function step133(): void { error_log('step133'); }
    public function step134(): void { error_log('step134'); }
    public function step135(): void { error_log('step135'); }
    public function step136(): void { error_log('step136'); }
    public function step137(): void { error_log('step137'); }
    public function step138(): void { error_log('step138'); }
    public function step139(): void { error_log('step139'); }
    public function step140(): void { error_log('step140'); }
    public function step141(): void { error_log('step141'); }
    public function step142(): void { error_log('step142'); }
    public function step143(): void { error_log('step143'); }
    public function step144(): void { error_log('step144'); }
    public function step145(): void { error_log('step145'); }
    public function step146(): void { error_log('step146'); }
    public function step147(): void { error_log('step147'); }
    public function step148(): void { error_log('step148'); }
    public function step149(): void { error_log('step149'); }
    public function step150(): void { error_log('step150'); }
    public function step151(): void { error_log('step151'); }
    public function step152(): void { error_log('step152'); }
    public function step153(): void { error_log('step153'); }
    public function step154(): void { error_log('step154'); }
    public function step155(): void { error_log('step155'); }
    public function step156(): void { error_log('step156'); }
    public function step157(): void { error_log('step157'); }
    public function step158(): void { error_log('step158'); }
    public function step159(): void { error_log('step159'); }
    public function step160(): void { error_log('step160'); }
    public function step161(): void { error_log('step161'); }
    public function step162(): void { error_log('step162'); }
    public function step163(): void { error_log('step163'); }
    public function step164(): void { error_log('step164'); }
    public function step165(): void { error_log('step165'); }
    public function step166(): void { error_log('step166'); }
    public function step167(): void { error_log('step167'); }
    public function step168(): void { error_log('step168'); }
    public function step169(): void { error_log('step169'); }
    public function step170(): void { error_log('step170'); }
    public function step171(): void { error_log('step171'); }
    public function step172(): void { error_log('step172'); }
    public function step173(): void { error_log('step173'); }
    public function step174(): void { error_log('step174'); }
    public function step175(): void { error_log('step175'); }
    public function step176(): void { error_log('step176'); }
    public function step177(): void { error_log('step177'); }
    public function step178(): void { error_log('step178'); }
    public function step179(): void { error_log('step179'); }
    public function step180(): void { error_log('step180'); }
    public function step181(): void { error_log('step181'); }
    public function step182(): void { error_log('step182'); }
    public function step183(): void { error_log('step183'); }
    public function step184(): void { error_log('step184'); }
    public function step185(): void { error_log('step185'); }
    public function step186(): void { error_log('step186'); }
    public function step187(): void { error_log('step187'); }
    public function step188(): void { error_log('step188'); }
    public function step189(): void { error_log('step189'); }
    public function step190(): void { error_log('step190'); }
    public function step191(): void { error_log('step191'); }
    public function step192(): void { error_log('step192'); }
    public function step193(): void { error_log('step193'); }
    public function step194(): void { error_log('step194'); }
    public function step195(): void { error_log('step195'); }
    public function step196(): void { error_log('step196'); }
    public function step197(): void { error_log('step197'); }
    public function step198(): void { error_log('step198'); }
    public function step199(): void { error_log('step199'); }
    public function step200(): void { error_log('step200'); }
    public function step201(): void { error_log('step201'); }
    public function step202(): void { error_log('step202'); }
    public function step203(): void { error_log('step203'); }
    public function step204(): void { error_log('step204'); }
    public function step205(): void { error_log('step205'); }
    public function step206(): void { error_log('step206'); }
    public function step207(): void { error_log('step207'); }
    public function step208(): void { error_log('step208'); }
    public function step209(): void { error_log('step209'); }
    public function step210(): void { error_log('step210'); }
    public function step211(): void { error_log('step211'); }
    public function step212(): void { error_log('step212'); }
    public function step213(): void { error_log('step213'); }
    public function step214(): void { error_log('step214'); }
    public function step215(): void { error_log('step215'); }
    public function step216(): void { error_log('step216'); }
    public function step217(): void { error_log('step217'); }
    public function step218(): void { error_log('step218'); }
    public function step219(): void { error_log('step219'); }
    public function step220(): void { error_log('step220'); }
    public function step221(): void { error_log('step221'); }
    public function step222(): void { error_log('step222'); }
    public function step223(): void { error_log('step223'); }
    public function step224(): void { error_log('step224'); }
    public function step225(): void { error_log('step225'); }
    public function step226(): void { error_log('step226'); }
    public function step227(): void { error_log('step227'); }
    public function step228(): void { error_log('step228'); }
    public function step229(): void { error_log('step229'); }
    public function step230(): void { error_log('step230'); }
    public function step231(): void { error_log('step231'); }
    public function step232(): void { error_log('step232'); }
    public function step233(): void { error_log('step233'); }
    public function step234(): void { error_log('step234'); }
    public function step235(): void { error_log('step235'); }
    public function step236(): void { error_log('step236'); }
    public function step237(): void { error_log('step237'); }
    public function step238(): void { error_log('step238'); }
    public function step239(): void { error_log('step239'); }
    public function step240(): void { error_log('step240'); }
    public function step241(): void { error_log('step241'); }
    public function step242(): void { error_log('step242'); }
    public function step243(): void { error_log('step243'); }
    public function step244(): void { error_log('step244'); }
    public function step245(): void { error_log('step245'); }
    public function step246(): void { error_log('step246'); }
    public function step247(): void { error_log('step247'); }
    public function step248(): void { error_log('step248'); }
    public function step249(): void { error_log('step249'); }
    public function step250(): void { error_log('step250'); }
    public function step251(): void { error_log('step251'); }
    public function step252(): void { error_log('step252'); }
    public function step253(): void { error_log('step253'); }
    public function step254(): void { error_log('step254'); }
    public function step255(): void { error_log('step255'); }
    public function step256(): void { error_log('step256'); }
    public function step257(): void { error_log('step257'); }
    public function step258(): void { error_log('step258'); }
    public function step259(): void { error_log('step259'); }
    public function step260(): void { error_log('step260'); }
}
