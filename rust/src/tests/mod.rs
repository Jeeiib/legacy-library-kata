//! Les tests unitaires, rangés par étape (voir le README).
//!
//! Important : la « base de données » est une variable globale partagée par tous les tests.
//! Chaque test commence donc par `DatabaseHelper::reset()`, et les tests s'exécutent un par un
//! (voir `.cargo/config.toml`).

mod test_data;

mod calculation;
mod library_controller;
mod loan;
mod loan_limits;
mod reservation;
mod search;
