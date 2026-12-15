//! Legacy Library : une application de bibliothèque écrite « à l'ancienne ».
//!
//! Les tests unitaires sont dans `src/tests/`, les tests d'intégration (API HTTP) dans `tests/`.

mod book;
mod database_helper;
mod library_controller;
mod library_manager;
mod loan;
mod user;

#[cfg(test)]
mod tests;

pub use book::Book;
pub use database_helper::{Database, DatabaseHelper};
pub use library_controller::{create_app, LibraryController};
pub use library_manager::{ILibraryUser, LibraryManager};
pub use loan::Loan;
pub use user::User;
