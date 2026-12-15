use serde::Serialize;

use crate::Loan;

#[derive(Debug, Clone, Default, Serialize)]
pub struct User {
    pub name: String,
    #[serde(rename = "type")]
    pub user_type: String, // STUDENT, TEACHER, LIBRARIAN, etc.
    pub loans: Vec<Loan>,

    pub notes: Option<String>,
}
