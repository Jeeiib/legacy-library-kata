package com.legacylibrary;

import java.util.ArrayList;
import java.util.List;

public class DatabaseHelper {
    public static List<Book> books = new ArrayList<>();
    public static List<User> users = new ArrayList<>();
    public static List<Loan> loans = new ArrayList<>();

    static {
        seed();
    }

    // Remet la « base de données » dans son état de départ (utilisé par les tests)
    public static void reset() {
        books.clear();
        users.clear();
        loans.clear();
        seed();
    }

    private static void seed() {
        User alice = new User();
        alice.name = "Alice";
        alice.type = "STUDENT";
        users.add(alice);

        User bob = new User();
        bob.name = "Bob";
        bob.type = "TEACHER";
        users.add(bob);

        Book b1 = new Book();
        b1.title = "Clean Code";
        b1.author = "Robert C. Martin";
        b1.isbn = "123-456";
        books.add(b1);

        EBook eb = new EBook();
        eb.title = "Effective Java";
        eb.author = "Joshua Bloch";
        eb.isbn = "999-888";
        eb.format = "PDF";
        books.add(eb);
    }
}
