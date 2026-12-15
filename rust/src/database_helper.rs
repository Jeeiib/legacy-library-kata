use std::sync::{LazyLock, Mutex, MutexGuard, PoisonError};

use crate::{Book, Loan, User};

pub struct Database {
    pub books: Vec<Book>,
    pub users: Vec<User>,
    pub loans: Vec<Loan>,
}

static DATABASE: LazyLock<Mutex<Database>> = LazyLock::new(|| Mutex::new(DatabaseHelper::seed()));

pub struct DatabaseHelper;

impl DatabaseHelper {
    // Accès à la « base de données » globale, partagée par tout le programme
    pub fn database() -> MutexGuard<'static, Database> {
        DATABASE.lock().unwrap_or_else(PoisonError::into_inner)
    }

    // Remet la « base de données » dans son état de départ (utilisé par les tests)
    pub fn reset() {
        *DatabaseHelper::database() = DatabaseHelper::seed();
    }

    fn seed() -> Database {
        let mut users = Vec::new();
        let mut books = Vec::new();

        let alice = User {
            name: "Alice".to_string(),
            user_type: "STUDENT".to_string(),
            ..User::default()
        };
        users.push(alice);

        let bob = User {
            name: "Bob".to_string(),
            user_type: "TEACHER".to_string(),
            ..User::default()
        };
        users.push(bob);

        let b1 = Book {
            title: "Clean Code".to_string(),
            author: "Robert C. Martin".to_string(),
            isbn: "123-456".to_string(),
            ..Book::default()
        };
        books.push(b1);

        let eb = Book {
            title: "Effective Java".to_string(),
            author: "Joshua Bloch".to_string(),
            isbn: "999-888".to_string(),
            format: Some("PDF".to_string()),
            ..Book::default()
        };
        books.push(eb);

        Database {
            books,
            users,
            loans: Vec::new(),
        }
    }
}
