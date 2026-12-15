//! Aide pour préparer les données d'un test (la partie « Arrange »).
//!
//! Au démarrage, la bibliothèque contient :
//!  - les utilisateurs Alice (STUDENT) et Bob (TEACHER) ;
//!  - le livre « Clean Code » (ISBN 123-456) et le livre numérique « Effective Java » (ISBN 999-888).

#![allow(dead_code)]

use crate::{Book, DatabaseHelper, User};

/// Ajoute un livre papier disponible à la bibliothèque.
pub fn add_book(isbn: &str) {
    DatabaseHelper::database().books.push(Book {
        title: format!("Livre {isbn}"),
        author: "Auteur inconnu".to_string(),
        isbn: isbn.to_string(),
        ..Book::default()
    });
}

/// Ajoute un livre numérique à la bibliothèque.
pub fn add_ebook(isbn: &str) {
    DatabaseHelper::database().books.push(Book {
        title: format!("Livre numérique {isbn}"),
        author: "Auteur inconnu".to_string(),
        isbn: isbn.to_string(),
        format: Some("EPUB".to_string()),
        ..Book::default()
    });
}

/// Ajoute un utilisateur. Types possibles : STUDENT, TEACHER, LIBRARIAN, GUEST.
pub fn add_user(name: &str, user_type: &str) {
    DatabaseHelper::database().users.push(User {
        name: name.to_string(),
        user_type: user_type.to_string(),
        ..User::default()
    });
}
