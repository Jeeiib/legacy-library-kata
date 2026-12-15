package com.legacylibrary;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

// Test d'origine du projet. Partie libre : que vérifie-t-il vraiment ?
public class LibraryControllerTest {

    @BeforeEach
    void resetDatabase() {
        DatabaseHelper.reset();
    }

    @Test
    public void testCreateLoanAndList() {
        LibraryController controller = new LibraryController();

        Map<String, String> req = new HashMap<>();
        req.put("isbn", "123-456");
        req.put("userName", "Alice");

        Loan loan = controller.createLoan(req);
        // Weak assertion: just checks not null
        Assertions.assertNotNull(loan);

        List<Loan> loans = controller.getUserLoans("Alice");
        Assertions.assertTrue(loans != null && loans.size() >= 1);
    }
}
