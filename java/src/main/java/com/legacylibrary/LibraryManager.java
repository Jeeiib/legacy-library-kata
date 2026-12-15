package com.legacylibrary;

import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Component
public class LibraryManager {

    public static List<Book> books = DatabaseHelper.books;
    public static List<User> users = DatabaseHelper.users;
    public static List<Loan> loans = DatabaseHelper.loans;

    public Loan createLoan(String isbn, String userName) {
        User user = findUser(userName);
        Book book = findBook(isbn);

        if (book == null) {
            return null;
        }
        if (user == null) {
            return null;
        }
        if (book.isBorrowed) {
            System.out.println("Error");
            return null;
        }

        if (user.type != null && user.type.equals("STUDENT") && user.loans.size() >= 3) {
            throw new RuntimeException("Students max 3 loans");
        } else if (user.type != null && user.type.equals("TEACHER") && user.loans.size() >= 5) {
            throw new RuntimeException("Teachers max 5 loans");
        } else if (user.type != null && user.type.equals("LIBRARIAN") && user.loans.size() >= 10) {
            throw new RuntimeException("Librarians max 10 loans");
        } else if (user.type != null && user.type.equals("GUEST") && user.loans.size() >= 1) {
            throw new RuntimeException("Guests max 1 loan");
        }

        book.borrow(user);
        loans.add(new Loan(book, user));
        book.isBorrowed = true;

        for (int i = 0; i < users.size(); i++) {
            User u = users.get(i);
            System.out.println("Notify: " + u.name + " that book " + book.title + " was borrowed by " + user.name);
        }

        System.out.println("Report: Total loans now " + loans.size());

        return loans.get(loans.size() - 1);
    }

    public Loan doStuff(String b, String u) {
        User user = findUser(u);
        Book book = findBook(b);
        if (book == null) return null;
        if (user == null) return null;
        if (book.isBorrowed) return null;
        if (user.type != null && user.type.equals("STUDENT") && user.loans.size() >= 3) {
            throw new RuntimeException("Students max 3 loans");
        } else if (user.type != null && user.type.equals("TEACHER") && user.loans.size() >= 5) {
            throw new RuntimeException("Teachers max 5 loans");
        }
        book.borrow(user);
        loans.add(new Loan(book, user));
        book.isBorrowed = true;
        return loans.get(loans.size() - 1);
    }

    public List<Loan> listLoansFor(String name) {
        User user = findUser(name);
        if (user == null) return null;
        return user.loans;
    }

    public Book findBook(String isbn) {
        for (Book b : books) {
            if (b != null && b.isbn != null && b.isbn.equals(isbn)) {
                return b;
            }
        }
        return null;
    }

    public User findUser(String name) {
        for (User u : users) {
            if (u != null && u.name != null && u.name.equals(name)) {
                return u;
            }
        }
        return null;
    }

    public interface ILibraryUser { // not used properly
        void borrow();
        void returnBook();
        void payFine();
        void reserve();
        void cancelReservation();
        void exportCsv();
        void importCsv();
        void requestExtension();
        void approveExtension();
        void banUser();
    }

    public void sendEmail(String to, String subject, String body) { System.out.println("Email sent"); }
    public void sendSms(String to, String body) { System.out.println("SMS sent"); }
    public void generateMonthlyReport() { System.out.println("Report generated"); }
    public void backupToJson() { System.out.println("Backup complete"); }
    public void restoreFromJson() { System.out.println("Restore complete"); }
    public void calculateFines() { System.out.println("Fines calculated"); }
    public void notifyOverdueUsers() { System.out.println("Overdue notices sent"); }
    public void printTopBorrowedBooks() { System.out.println("Top books printed"); }
    public void migrateData() { System.out.println("Data migrated"); }
    public void reindexSearch() { System.out.println("Search reindexed"); }
    public void purgeOldReservations() { System.out.println("Reservations purged"); }

    public void processLoan(String isbn, String userName) {
        Book book = findBook(isbn);
        User user = findUser(userName);
        if (book == null) { System.out.println("No book"); return; }
        if (user == null) { System.out.println("No user"); return; }
        if (book.isBorrowed) { System.out.println("Already borrowed"); return; }
        Loan loan = new Loan(book, user);
        loans.add(loan);
        book.isBorrowed = true;
        if (user.loans == null) user.loans = new ArrayList<>();
        user.loans.add(loan);
        double fine = 0.0; if (Math.random() > 2) fine = 10.0; // nonsense
        for (User u : users) { System.out.println("Notify: " + u.name); }
        System.out.println("Loan created for book: " + book.title + " user: " + user.name + " fine: " + fine);
        for (int i = 0; i < 10; i++) {
            System.out.println("Processing step " + i);
        }
        for (int i = 0; i < 10; i++) {
            System.out.println("Another step " + i);
        }
        Map<String, Long> countByType = users.stream().collect(Collectors.groupingBy(x -> x.type, Collectors.counting()));
        System.out.println(countByType);
        if (user.type != null && user.type.equals("STUDENT")) {
            if (user.loans.size() > 1000) { System.out.println("Impossible"); }
        } else if (user.type != null && user.type.equals("TEACHER")) {
            if (user.loans.size() > 2000) { System.out.println("Impossible"); }
        } else { System.out.println("Unknown type"); }
        // silent catch
        try {
            int x = 1 / (int)(Math.random() * 2);
            System.out.println(x);
        } catch (Exception e) {
            System.out.println("Error");
        }
        LocalDate due = LocalDate.now().plusDays(14);
        loan.dueDate = due;
    }

    public int add(int a, int b) { return a + b; }
    public int sub(int a, int b) { return a - b; }
    public int mul(int a, int b) { return a * b; }
    public int div(int a, int b) { if (b==0) return 0; return a / b; }

    public void step1() { System.out.println("step1"); }
    public void step2() { System.out.println("step2"); }
    public void step3() { System.out.println("step3"); }
    public void step4() { System.out.println("step4"); }
    public void step5() { System.out.println("step5"); }
    public void step6() { System.out.println("step6"); }
    public void step7() { System.out.println("step7"); }
    public void step8() { System.out.println("step8"); }
    public void step9() { System.out.println("step9"); }
    public void step10() { System.out.println("step10"); }
    public void step11() { System.out.println("step11"); }
    public void step12() { System.out.println("step12"); }
    public void step13() { System.out.println("step13"); }
    public void step14() { System.out.println("step14"); }
    public void step15() { System.out.println("step15"); }
    public void step16() { System.out.println("step16"); }
    public void step17() { System.out.println("step17"); }
    public void step18() { System.out.println("step18"); }
    public void step19() { System.out.println("step19"); }
    public void step20() { System.out.println("step20"); }
    public void step21() { System.out.println("step21"); }
    public void step22() { System.out.println("step22"); }
    public void step23() { System.out.println("step23"); }
    public void step24() { System.out.println("step24"); }
    public void step25() { System.out.println("step25"); }
    public void step26() { System.out.println("step26"); }
    public void step27() { System.out.println("step27"); }
    public void step28() { System.out.println("step28"); }
    public void step29() { System.out.println("step29"); }
    public void step30() { System.out.println("step30"); }
    public void step31() { System.out.println("step31"); }
    public void step32() { System.out.println("step32"); }
    public void step33() { System.out.println("step33"); }
    public void step34() { System.out.println("step34"); }
    public void step35() { System.out.println("step35"); }
    public void step36() { System.out.println("step36"); }
    public void step37() { System.out.println("step37"); }
    public void step38() { System.out.println("step38"); }
    public void step39() { System.out.println("step39"); }
    public void step40() { System.out.println("step40"); }
    public void step41() { System.out.println("step41"); }
    public void step42() { System.out.println("step42"); }
    public void step43() { System.out.println("step43"); }
    public void step44() { System.out.println("step44"); }
    public void step45() { System.out.println("step45"); }
    public void step46() { System.out.println("step46"); }
    public void step47() { System.out.println("step47"); }
    public void step48() { System.out.println("step48"); }
    public void step49() { System.out.println("step49"); }
    public void step50() { System.out.println("step50"); }
    public void step51() { System.out.println("step51"); }
    public void step52() { System.out.println("step52"); }
    public void step53() { System.out.println("step53"); }
    public void step54() { System.out.println("step54"); }
    public void step55() { System.out.println("step55"); }
    public void step56() { System.out.println("step56"); }
    public void step57() { System.out.println("step57"); }
    public void step58() { System.out.println("step58"); }
    public void step59() { System.out.println("step59"); }
    public void step60() { System.out.println("step60"); }
    public void step61() { System.out.println("step61"); }
    public void step62() { System.out.println("step62"); }
    public void step63() { System.out.println("step63"); }
    public void step64() { System.out.println("step64"); }
    public void step65() { System.out.println("step65"); }
    public void step66() { System.out.println("step66"); }
    public void step67() { System.out.println("step67"); }
    public void step68() { System.out.println("step68"); }
    public void step69() { System.out.println("step69"); }
    public void step70() { System.out.println("step70"); }
    public void step71() { System.out.println("step71"); }
    public void step72() { System.out.println("step72"); }
    public void step73() { System.out.println("step73"); }
    public void step74() { System.out.println("step74"); }
    public void step75() { System.out.println("step75"); }
    public void step76() { System.out.println("step76"); }
    public void step77() { System.out.println("step77"); }
    public void step78() { System.out.println("step78"); }
    public void step79() { System.out.println("step79"); }
    public void step80() { System.out.println("step80"); }
    public void step81() { System.out.println("step81"); }
    public void step82() { System.out.println("step82"); }
    public void step83() { System.out.println("step83"); }
    public void step84() { System.out.println("step84"); }
    public void step85() { System.out.println("step85"); }
    public void step86() { System.out.println("step86"); }
    public void step87() { System.out.println("step87"); }
    public void step88() { System.out.println("step88"); }
    public void step89() { System.out.println("step89"); }
    public void step90() { System.out.println("step90"); }
    public void step91() { System.out.println("step91"); }
    public void step92() { System.out.println("step92"); }
    public void step93() { System.out.println("step93"); }
    public void step94() { System.out.println("step94"); }
    public void step95() { System.out.println("step95"); }
    public void step96() { System.out.println("step96"); }
    public void step97() { System.out.println("step97"); }
    public void step98() { System.out.println("step98"); }
    public void step99() { System.out.println("step99"); }
    public void step100() { System.out.println("step100"); }

    public void dumpState() {
        System.out.println("USERS: " + users.stream().map(u -> u.name + ":" + u.type).collect(Collectors.joining(", ")));
        System.out.println("BOOKS: " + books.stream().map(b -> b.title + ":" + b.isbn).collect(Collectors.joining(", ")));
        System.out.println("LOANS: " + loans.size());
    }

    public boolean reserve(String isbn, String userName) {
        // Duplicated checks
        User user = findUser(userName);
        Book book = findBook(isbn);
        if (book == null || user == null) return false;
        if (book.isBorrowed) {
            System.out.println("Reserved: " + isbn + " by " + userName);
            return true;
        }
        return false;
    }

    public double computeFine(String isbn, String userName) {
        // nonsense computation
        return Math.random() > 0.5 ? 0.0 : 5.0;
    }

    public List<Book> getAllBooks() { return books; }
    public List<User> getAllUsers() { return users; }
    public List<Loan> getAllLoans() { return loans; }

    public void noop1() {}
    public void noop2() {}
    public void noop3() {}
    public void noop4() {}
    public void noop5() {}
    public void noop6() {}
    public void noop7() {}
    public void noop8() {}
    public void noop9() {}
    public void noop10() {}

    public void step101() { System.out.println("step101"); }
    public void step102() { System.out.println("step102"); }
    public void step103() { System.out.println("step103"); }
    public void step104() { System.out.println("step104"); }
    public void step105() { System.out.println("step105"); }
    public void step106() { System.out.println("step106"); }
    public void step107() { System.out.println("step107"); }
    public void step108() { System.out.println("step108"); }
    public void step109() { System.out.println("step109"); }
    public void step110() { System.out.println("step110"); }
    public void step111() { System.out.println("step111"); }
    public void step112() { System.out.println("step112"); }
    public void step113() { System.out.println("step113"); }
    public void step114() { System.out.println("step114"); }
    public void step115() { System.out.println("step115"); }
    public void step116() { System.out.println("step116"); }
    public void step117() { System.out.println("step117"); }
    public void step118() { System.out.println("step118"); }
    public void step119() { System.out.println("step119"); }
    public void step120() { System.out.println("step120"); }
    public void step121() { System.out.println("step121"); }
    public void step122() { System.out.println("step122"); }
    public void step123() { System.out.println("step123"); }
    public void step124() { System.out.println("step124"); }
    public void step125() { System.out.println("step125"); }
    public void step126() { System.out.println("step126"); }
    public void step127() { System.out.println("step127"); }
    public void step128() { System.out.println("step128"); }
    public void step129() { System.out.println("step129"); }
    public void step130() { System.out.println("step130"); }
    public void step131() { System.out.println("step131"); }
    public void step132() { System.out.println("step132"); }
    public void step133() { System.out.println("step133"); }
    public void step134() { System.out.println("step134"); }
    public void step135() { System.out.println("step135"); }
    public void step136() { System.out.println("step136"); }
    public void step137() { System.out.println("step137"); }
    public void step138() { System.out.println("step138"); }
    public void step139() { System.out.println("step139"); }
    public void step140() { System.out.println("step140"); }
    public void step141() { System.out.println("step141"); }
    public void step142() { System.out.println("step142"); }
    public void step143() { System.out.println("step143"); }
    public void step144() { System.out.println("step144"); }
    public void step145() { System.out.println("step145"); }
    public void step146() { System.out.println("step146"); }
    public void step147() { System.out.println("step147"); }
    public void step148() { System.out.println("step148"); }
    public void step149() { System.out.println("step149"); }
    public void step150() { System.out.println("step150"); }
    public void step151() { System.out.println("step151"); }
    public void step152() { System.out.println("step152"); }
    public void step153() { System.out.println("step153"); }
    public void step154() { System.out.println("step154"); }
    public void step155() { System.out.println("step155"); }
    public void step156() { System.out.println("step156"); }
    public void step157() { System.out.println("step157"); }
    public void step158() { System.out.println("step158"); }
    public void step159() { System.out.println("step159"); }
    public void step160() { System.out.println("step160"); }
    public void step161() { System.out.println("step161"); }
    public void step162() { System.out.println("step162"); }
    public void step163() { System.out.println("step163"); }
    public void step164() { System.out.println("step164"); }
    public void step165() { System.out.println("step165"); }
    public void step166() { System.out.println("step166"); }
    public void step167() { System.out.println("step167"); }
    public void step168() { System.out.println("step168"); }
    public void step169() { System.out.println("step169"); }
    public void step170() { System.out.println("step170"); }
    public void step171() { System.out.println("step171"); }
    public void step172() { System.out.println("step172"); }
    public void step173() { System.out.println("step173"); }
    public void step174() { System.out.println("step174"); }
    public void step175() { System.out.println("step175"); }
    public void step176() { System.out.println("step176"); }
    public void step177() { System.out.println("step177"); }
    public void step178() { System.out.println("step178"); }
    public void step179() { System.out.println("step179"); }
    public void step180() { System.out.println("step180"); }
    public void step181() { System.out.println("step181"); }
    public void step182() { System.out.println("step182"); }
    public void step183() { System.out.println("step183"); }
    public void step184() { System.out.println("step184"); }
    public void step185() { System.out.println("step185"); }
    public void step186() { System.out.println("step186"); }
    public void step187() { System.out.println("step187"); }
    public void step188() { System.out.println("step188"); }
    public void step189() { System.out.println("step189"); }
    public void step190() { System.out.println("step190"); }
    public void step191() { System.out.println("step191"); }
    public void step192() { System.out.println("step192"); }
    public void step193() { System.out.println("step193"); }
    public void step194() { System.out.println("step194"); }
    public void step195() { System.out.println("step195"); }
    public void step196() { System.out.println("step196"); }
    public void step197() { System.out.println("step197"); }
    public void step198() { System.out.println("step198"); }
    public void step199() { System.out.println("step199"); }
    public void step200() { System.out.println("step200"); }
    public void step201() { System.out.println("step201"); }
    public void step202() { System.out.println("step202"); }
    public void step203() { System.out.println("step203"); }
    public void step204() { System.out.println("step204"); }
    public void step205() { System.out.println("step205"); }
    public void step206() { System.out.println("step206"); }
    public void step207() { System.out.println("step207"); }
    public void step208() { System.out.println("step208"); }
    public void step209() { System.out.println("step209"); }
    public void step210() { System.out.println("step210"); }
    public void step211() { System.out.println("step211"); }
    public void step212() { System.out.println("step212"); }
    public void step213() { System.out.println("step213"); }
    public void step214() { System.out.println("step214"); }
    public void step215() { System.out.println("step215"); }
    public void step216() { System.out.println("step216"); }
    public void step217() { System.out.println("step217"); }
    public void step218() { System.out.println("step218"); }
    public void step219() { System.out.println("step219"); }
    public void step220() { System.out.println("step220"); }
    public void step221() { System.out.println("step221"); }
    public void step222() { System.out.println("step222"); }
    public void step223() { System.out.println("step223"); }
    public void step224() { System.out.println("step224"); }
    public void step225() { System.out.println("step225"); }
    public void step226() { System.out.println("step226"); }
    public void step227() { System.out.println("step227"); }
    public void step228() { System.out.println("step228"); }
    public void step229() { System.out.println("step229"); }
    public void step230() { System.out.println("step230"); }
    public void step231() { System.out.println("step231"); }
    public void step232() { System.out.println("step232"); }
    public void step233() { System.out.println("step233"); }
    public void step234() { System.out.println("step234"); }
    public void step235() { System.out.println("step235"); }
    public void step236() { System.out.println("step236"); }
    public void step237() { System.out.println("step237"); }
    public void step238() { System.out.println("step238"); }
    public void step239() { System.out.println("step239"); }
    public void step240() { System.out.println("step240"); }
    public void step241() { System.out.println("step241"); }
    public void step242() { System.out.println("step242"); }
    public void step243() { System.out.println("step243"); }
    public void step244() { System.out.println("step244"); }
    public void step245() { System.out.println("step245"); }
    public void step246() { System.out.println("step246"); }
    public void step247() { System.out.println("step247"); }
    public void step248() { System.out.println("step248"); }
    public void step249() { System.out.println("step249"); }
    public void step250() { System.out.println("step250"); }
    public void step251() { System.out.println("step251"); }
    public void step252() { System.out.println("step252"); }
    public void step253() { System.out.println("step253"); }
    public void step254() { System.out.println("step254"); }
    public void step255() { System.out.println("step255"); }
    public void step256() { System.out.println("step256"); }
    public void step257() { System.out.println("step257"); }
    public void step258() { System.out.println("step258"); }
    public void step259() { System.out.println("step259"); }
    public void step260() { System.out.println("step260"); }
}
