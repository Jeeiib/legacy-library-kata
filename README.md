# LegacyLibraryKata

## 📌 Context
This kata demonstrates a Java 21 monolith violating OOP, SOLID, clean code and design patterns.
Learning objectives:
- Identify anti-patterns
- Apply SOLID principles
- Implement missing design patterns
- Improve code quality

## 🛠 Tech Stack
- Java 21 (records, sealed classes)
- Spring Boot 3.2 (REST API)
- Maven (dependency management)
- In-memory data (no database)

## 🔍 Present Violations

| Type           | Example                          | Location               |
|----------------|----------------------------------|------------------------|
| OOP            | Public attributes                | `Book`, `User`         |
| SRP            | God Class                        | `LibraryManager` (500+ lines) |
| OCP            | Hardcoded user type logic        | `createLoan()`         |
| Clean Code     | 80+ line methods                 | `processLoan()`        |
| Missing DPs    | No Factory for books             | `if-else` creation     |

## 📝 Refactoring Steps
1. Encapsulation: Make attributes private + add getters/setters
2. SRP: Split `LibraryManager` into services (`BookService`, `UserService`, etc.)
3. OCP: Implement Strategy Pattern for loan rules
4. LSP: Fix `Book`/`EBook` hierarchy
5. ISP: Create role-specific interfaces
6. DIP: Use dependency injection
7. Design Patterns:
   - Add `BookFactory`
   - Implement Observer Pattern for notifications
   - Create DTOs for API
8. Clean Code:
   - Rename methods/variables
   - Split long methods
   - Proper error handling

## 🚀 Future Evolution Ideas
After refactoring, consider adding:
1. Reservation system with queue
2. Advanced search (title, author, category)
3. Fine management with automatic calculation
4. Authentication (admin/user roles)
5. CSV import/export for books
6. Statistics (most borrowed books)
7. Multi-library support
8. Recommendation system based on loans
9. Email notifications (JavaMail integration)
10. Persistence (JSON files or database)

## 🎯 How to Run
```bash
mvn spring-boot:run
```

## 📥 Example API Calls
```bash
# Create loan (multiple violations)
curl -X POST http://localhost:8080/loans \
  -H "Content-Type: application/json" \
  -d '{"isbn":"123-456","userName":"Alice"}'

# List user loans (exposes internal data)
curl http://localhost:8080/users/Alice/loans
```

## 📚 Resources
- [Clean Code - Robert C. Martin](https://www.oreilly.com/library/view/clean-code/9780136083238/)
- [Design Patterns - Gamma et al.](https://en.wikipedia.org/wiki/Design_Patterns)


## 📄 License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
