use chrono::{Days, Local, NaiveDate};
use serde::Serialize;

use crate::{Book, User};

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Loan {
    pub book: Book,
    pub user: User,
    pub loan_date: NaiveDate,
    pub due_date: NaiveDate,
}

impl Loan {
    pub fn new(book: Book, user: User) -> Loan {
        // copie de l'utilisateur sans ses emprunts : évite que les emprunts s'emboîtent à l'infini
        let mut user = user;
        user.loans.clear();
        Loan {
            book,
            user,
            loan_date: Local::now().date_naive(),
            due_date: Local::now().date_naive() + Days::new(14),
        }
    }
}
