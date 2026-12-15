//! Test d'origine du projet. Partie libre : que vérifie-t-il vraiment ?

use std::collections::HashMap;

use crate::{DatabaseHelper, LibraryController};

#[test]
fn test_create_loan_and_list() {
    DatabaseHelper::reset();
    let controller = LibraryController::new();

    let mut req = HashMap::new();
    req.insert("isbn".to_string(), "123-456".to_string());
    req.insert("userName".to_string(), "Alice".to_string());

    let loan = controller.create_loan(&req);
    // Weak assertion: just checks not null
    assert!(loan.is_ok());

    let loans = controller.get_user_loans("Alice");
    assert!(loans.is_some() && !loans.unwrap().is_empty());
}
