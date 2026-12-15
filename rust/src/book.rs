use serde::Serialize;

use crate::{Loan, User};

#[derive(Debug, Clone, Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Book {
    pub title: String,
    pub author: String,
    pub isbn: String,
    pub is_borrowed: bool,
    // Rempli seulement pour un livre numérique (« EBook ») : EPUB, PDF, etc.
    #[serde(skip_serializing_if = "Option::is_none")]
    pub format: Option<String>,
}

impl Book {
    pub fn borrow(&mut self, user: &mut User) -> Result<(), String> {
        if self.format.is_some() {
            return Err("Cannot borrow EBooks!".to_string());
        }
        self.is_borrowed = true;
        user.loans.push(Loan::new(self.clone(), user.clone()));
        if user.user_type == "STUDENT" && user.loans.len() > 3 {
            return Err("Too many loans".to_string());
        }
        Ok(())
    }
}
