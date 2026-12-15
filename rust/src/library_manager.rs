use std::collections::HashMap;
use std::time::{SystemTime, UNIX_EPOCH};

use chrono::{Days, Local};

use crate::{Book, DatabaseHelper, Loan, User};

pub trait ILibraryUser {
    // not used properly
    fn borrow(&self);
    fn return_book(&self);
    fn pay_fine(&self);
    fn reserve(&self);
    fn cancel_reservation(&self);
    fn export_csv(&self);
    fn import_csv(&self);
    fn request_extension(&self);
    fn approve_extension(&self);
    fn ban_user(&self);
}

// « Math.random() » du pauvre : un nombre entre 0 et 1 tiré de l'horloge
fn random() -> f64 {
    SystemTime::now().duration_since(UNIX_EPOCH).unwrap().subsec_nanos() as f64 / 1_000_000_000.0
}

#[derive(Debug, Default)]
pub struct LibraryManager;

impl LibraryManager {
    pub fn new() -> LibraryManager {
        LibraryManager
    }

    pub fn create_loan(&self, isbn: &str, user_name: &str) -> Result<Option<Loan>, String> {
        let mut guard = DatabaseHelper::database();
        let db = &mut *guard;
        let user = db.users.iter_mut().find(|u| u.name == user_name);
        let book = db.books.iter_mut().find(|b| b.isbn == isbn);

        let book = match book {
            None => return Ok(None),
            Some(b) => b,
        };
        let user = match user {
            None => return Ok(None),
            Some(u) => u,
        };
        if book.is_borrowed {
            println!("Error");
            return Ok(None);
        }

        if user.user_type == "STUDENT" && user.loans.len() >= 3 {
            return Err("Students max 3 loans".to_string());
        } else if user.user_type == "TEACHER" && user.loans.len() >= 5 {
            return Err("Teachers max 5 loans".to_string());
        } else if user.user_type == "LIBRARIAN" && user.loans.len() >= 10 {
            return Err("Librarians max 10 loans".to_string());
        } else if user.user_type == "GUEST" && !user.loans.is_empty() {
            return Err("Guests max 1 loan".to_string());
        }

        book.borrow(user)?;
        db.loans.push(Loan::new(book.clone(), user.clone()));
        book.is_borrowed = true;

        let book_title = book.title.clone();
        let borrower = user.name.clone();
        for i in 0..db.users.len() {
            let u = &db.users[i];
            println!("Notify: {} that book {} was borrowed by {}", u.name, book_title, borrower);
        }

        println!("Report: Total loans now {}", db.loans.len());

        Ok(db.loans.last().cloned())
    }

    pub fn do_stuff(&self, b: &str, u: &str) -> Result<Option<Loan>, String> {
        let mut guard = DatabaseHelper::database();
        let db = &mut *guard;
        let user = db.users.iter_mut().find(|x| x.name == u);
        let book = db.books.iter_mut().find(|x| x.isbn == b);
        let Some(book) = book else { return Ok(None) };
        let Some(user) = user else { return Ok(None) };
        if book.is_borrowed { return Ok(None); }
        if user.user_type == "STUDENT" && user.loans.len() >= 3 {
            return Err("Students max 3 loans".to_string());
        } else if user.user_type == "TEACHER" && user.loans.len() >= 5 {
            return Err("Teachers max 5 loans".to_string());
        }
        book.borrow(user)?;
        db.loans.push(Loan::new(book.clone(), user.clone()));
        book.is_borrowed = true;
        Ok(db.loans.last().cloned())
    }

    pub fn list_loans_for(&self, name: &str) -> Option<Vec<Loan>> {
        let user = self.find_user(name)?;
        Some(user.loans)
    }

    pub fn find_book(&self, isbn: &str) -> Option<Book> {
        let db = DatabaseHelper::database();
        for b in db.books.iter() {
            if !b.isbn.is_empty() && b.isbn == isbn {
                return Some(b.clone());
            }
        }
        None
    }

    pub fn find_user(&self, name: &str) -> Option<User> {
        let db = DatabaseHelper::database();
        for u in db.users.iter() {
            if !u.name.is_empty() && u.name == name {
                return Some(u.clone());
            }
        }
        None
    }

    pub fn send_email(&self, _to: &str, _subject: &str, _body: &str) { println!("Email sent"); }
    pub fn send_sms(&self, _to: &str, _body: &str) { println!("SMS sent"); }
    pub fn generate_monthly_report(&self) { println!("Report generated"); }
    pub fn backup_to_json(&self) { println!("Backup complete"); }
    pub fn restore_from_json(&self) { println!("Restore complete"); }
    pub fn calculate_fines(&self) { println!("Fines calculated"); }
    pub fn notify_overdue_users(&self) { println!("Overdue notices sent"); }
    pub fn print_top_borrowed_books(&self) { println!("Top books printed"); }
    pub fn migrate_data(&self) { println!("Data migrated"); }
    pub fn reindex_search(&self) { println!("Search reindexed"); }
    pub fn purge_old_reservations(&self) { println!("Reservations purged"); }

    pub fn process_loan(&self, isbn: &str, user_name: &str) {
        let mut guard = DatabaseHelper::database();
        let db = &mut *guard;
        let Some(book_index) = db.books.iter().position(|b| b.isbn == isbn) else { println!("No book"); return; };
        let Some(user_index) = db.users.iter().position(|u| u.name == user_name) else { println!("No user"); return; };
        if db.books[book_index].is_borrowed { println!("Already borrowed"); return; }
        let mut loan = Loan::new(db.books[book_index].clone(), db.users[user_index].clone());
        db.books[book_index].is_borrowed = true;
        let mut fine = 0.0; if random() > 2.0 { fine = 10.0; } // nonsense
        for u in db.users.iter() { println!("Notify: {}", u.name); }
        println!("Loan created for book: {} user: {} fine: {}", db.books[book_index].title, db.users[user_index].name, fine);
        for i in 0..10 {
            println!("Processing step {}", i);
        }
        for i in 0..10 {
            println!("Another step {}", i);
        }
        let mut count_by_type: HashMap<String, usize> = HashMap::new();
        for x in db.users.iter() { *count_by_type.entry(x.user_type.clone()).or_insert(0) += 1; }
        println!("{:?}", count_by_type);
        let user = &db.users[user_index];
        if user.user_type == "STUDENT" {
            if user.loans.len() > 1000 { println!("Impossible"); }
        } else if user.user_type == "TEACHER" {
            if user.loans.len() > 2000 { println!("Impossible"); }
        } else { println!("Unknown type"); }
        // silent catch
        match 1i32.checked_div((random() * 2.0) as i32) {
            Some(x) => println!("{}", x),
            None => println!("Error"),
        }
        let due = Local::now().date_naive() + Days::new(14);
        loan.due_date = due;
        db.loans.push(loan.clone());
        db.users[user_index].loans.push(loan);
    }

    pub fn add(&self, a: i32, b: i32) -> i32 { a + b }
    pub fn sub(&self, a: i32, b: i32) -> i32 { a - b }
    pub fn mul(&self, a: i32, b: i32) -> i32 { a * b }
    pub fn div(&self, a: i32, b: i32) -> i32 { if b == 0 { return 0; } a / b }

    pub fn step1(&self) { println!("step1"); }
    pub fn step2(&self) { println!("step2"); }
    pub fn step3(&self) { println!("step3"); }
    pub fn step4(&self) { println!("step4"); }
    pub fn step5(&self) { println!("step5"); }
    pub fn step6(&self) { println!("step6"); }
    pub fn step7(&self) { println!("step7"); }
    pub fn step8(&self) { println!("step8"); }
    pub fn step9(&self) { println!("step9"); }
    pub fn step10(&self) { println!("step10"); }
    pub fn step11(&self) { println!("step11"); }
    pub fn step12(&self) { println!("step12"); }
    pub fn step13(&self) { println!("step13"); }
    pub fn step14(&self) { println!("step14"); }
    pub fn step15(&self) { println!("step15"); }
    pub fn step16(&self) { println!("step16"); }
    pub fn step17(&self) { println!("step17"); }
    pub fn step18(&self) { println!("step18"); }
    pub fn step19(&self) { println!("step19"); }
    pub fn step20(&self) { println!("step20"); }
    pub fn step21(&self) { println!("step21"); }
    pub fn step22(&self) { println!("step22"); }
    pub fn step23(&self) { println!("step23"); }
    pub fn step24(&self) { println!("step24"); }
    pub fn step25(&self) { println!("step25"); }
    pub fn step26(&self) { println!("step26"); }
    pub fn step27(&self) { println!("step27"); }
    pub fn step28(&self) { println!("step28"); }
    pub fn step29(&self) { println!("step29"); }
    pub fn step30(&self) { println!("step30"); }
    pub fn step31(&self) { println!("step31"); }
    pub fn step32(&self) { println!("step32"); }
    pub fn step33(&self) { println!("step33"); }
    pub fn step34(&self) { println!("step34"); }
    pub fn step35(&self) { println!("step35"); }
    pub fn step36(&self) { println!("step36"); }
    pub fn step37(&self) { println!("step37"); }
    pub fn step38(&self) { println!("step38"); }
    pub fn step39(&self) { println!("step39"); }
    pub fn step40(&self) { println!("step40"); }
    pub fn step41(&self) { println!("step41"); }
    pub fn step42(&self) { println!("step42"); }
    pub fn step43(&self) { println!("step43"); }
    pub fn step44(&self) { println!("step44"); }
    pub fn step45(&self) { println!("step45"); }
    pub fn step46(&self) { println!("step46"); }
    pub fn step47(&self) { println!("step47"); }
    pub fn step48(&self) { println!("step48"); }
    pub fn step49(&self) { println!("step49"); }
    pub fn step50(&self) { println!("step50"); }
    pub fn step51(&self) { println!("step51"); }
    pub fn step52(&self) { println!("step52"); }
    pub fn step53(&self) { println!("step53"); }
    pub fn step54(&self) { println!("step54"); }
    pub fn step55(&self) { println!("step55"); }
    pub fn step56(&self) { println!("step56"); }
    pub fn step57(&self) { println!("step57"); }
    pub fn step58(&self) { println!("step58"); }
    pub fn step59(&self) { println!("step59"); }
    pub fn step60(&self) { println!("step60"); }
    pub fn step61(&self) { println!("step61"); }
    pub fn step62(&self) { println!("step62"); }
    pub fn step63(&self) { println!("step63"); }
    pub fn step64(&self) { println!("step64"); }
    pub fn step65(&self) { println!("step65"); }
    pub fn step66(&self) { println!("step66"); }
    pub fn step67(&self) { println!("step67"); }
    pub fn step68(&self) { println!("step68"); }
    pub fn step69(&self) { println!("step69"); }
    pub fn step70(&self) { println!("step70"); }
    pub fn step71(&self) { println!("step71"); }
    pub fn step72(&self) { println!("step72"); }
    pub fn step73(&self) { println!("step73"); }
    pub fn step74(&self) { println!("step74"); }
    pub fn step75(&self) { println!("step75"); }
    pub fn step76(&self) { println!("step76"); }
    pub fn step77(&self) { println!("step77"); }
    pub fn step78(&self) { println!("step78"); }
    pub fn step79(&self) { println!("step79"); }
    pub fn step80(&self) { println!("step80"); }
    pub fn step81(&self) { println!("step81"); }
    pub fn step82(&self) { println!("step82"); }
    pub fn step83(&self) { println!("step83"); }
    pub fn step84(&self) { println!("step84"); }
    pub fn step85(&self) { println!("step85"); }
    pub fn step86(&self) { println!("step86"); }
    pub fn step87(&self) { println!("step87"); }
    pub fn step88(&self) { println!("step88"); }
    pub fn step89(&self) { println!("step89"); }
    pub fn step90(&self) { println!("step90"); }
    pub fn step91(&self) { println!("step91"); }
    pub fn step92(&self) { println!("step92"); }
    pub fn step93(&self) { println!("step93"); }
    pub fn step94(&self) { println!("step94"); }
    pub fn step95(&self) { println!("step95"); }
    pub fn step96(&self) { println!("step96"); }
    pub fn step97(&self) { println!("step97"); }
    pub fn step98(&self) { println!("step98"); }
    pub fn step99(&self) { println!("step99"); }
    pub fn step100(&self) { println!("step100"); }

    pub fn dump_state(&self) {
        let db = DatabaseHelper::database();
        println!("USERS: {}", db.users.iter().map(|u| format!("{}:{}", u.name, u.user_type)).collect::<Vec<_>>().join(", "));
        println!("BOOKS: {}", db.books.iter().map(|b| format!("{}:{}", b.title, b.isbn)).collect::<Vec<_>>().join(", "));
        println!("LOANS: {}", db.loans.len());
    }

    pub fn reserve(&self, isbn: &str, user_name: &str) -> bool {
        // Duplicated checks
        let user = self.find_user(user_name);
        let book = self.find_book(isbn);
        let (Some(book), Some(_user)) = (book, user) else { return false };
        if book.is_borrowed {
            println!("Reserved: {} by {}", isbn, user_name);
            return true;
        }
        false
    }

    pub fn compute_fine(&self, _isbn: &str, _user_name: &str) -> f64 {
        // nonsense computation
        if random() > 0.5 { 0.0 } else { 5.0 }
    }

    pub fn get_all_books(&self) -> Vec<Book> { DatabaseHelper::database().books.clone() }
    pub fn get_all_users(&self) -> Vec<User> { DatabaseHelper::database().users.clone() }
    pub fn get_all_loans(&self) -> Vec<Loan> { DatabaseHelper::database().loans.clone() }

    pub fn noop1(&self) {}
    pub fn noop2(&self) {}
    pub fn noop3(&self) {}
    pub fn noop4(&self) {}
    pub fn noop5(&self) {}
    pub fn noop6(&self) {}
    pub fn noop7(&self) {}
    pub fn noop8(&self) {}
    pub fn noop9(&self) {}
    pub fn noop10(&self) {}

    pub fn step101(&self) { println!("step101"); }
    pub fn step102(&self) { println!("step102"); }
    pub fn step103(&self) { println!("step103"); }
    pub fn step104(&self) { println!("step104"); }
    pub fn step105(&self) { println!("step105"); }
    pub fn step106(&self) { println!("step106"); }
    pub fn step107(&self) { println!("step107"); }
    pub fn step108(&self) { println!("step108"); }
    pub fn step109(&self) { println!("step109"); }
    pub fn step110(&self) { println!("step110"); }
    pub fn step111(&self) { println!("step111"); }
    pub fn step112(&self) { println!("step112"); }
    pub fn step113(&self) { println!("step113"); }
    pub fn step114(&self) { println!("step114"); }
    pub fn step115(&self) { println!("step115"); }
    pub fn step116(&self) { println!("step116"); }
    pub fn step117(&self) { println!("step117"); }
    pub fn step118(&self) { println!("step118"); }
    pub fn step119(&self) { println!("step119"); }
    pub fn step120(&self) { println!("step120"); }
    pub fn step121(&self) { println!("step121"); }
    pub fn step122(&self) { println!("step122"); }
    pub fn step123(&self) { println!("step123"); }
    pub fn step124(&self) { println!("step124"); }
    pub fn step125(&self) { println!("step125"); }
    pub fn step126(&self) { println!("step126"); }
    pub fn step127(&self) { println!("step127"); }
    pub fn step128(&self) { println!("step128"); }
    pub fn step129(&self) { println!("step129"); }
    pub fn step130(&self) { println!("step130"); }
    pub fn step131(&self) { println!("step131"); }
    pub fn step132(&self) { println!("step132"); }
    pub fn step133(&self) { println!("step133"); }
    pub fn step134(&self) { println!("step134"); }
    pub fn step135(&self) { println!("step135"); }
    pub fn step136(&self) { println!("step136"); }
    pub fn step137(&self) { println!("step137"); }
    pub fn step138(&self) { println!("step138"); }
    pub fn step139(&self) { println!("step139"); }
    pub fn step140(&self) { println!("step140"); }
    pub fn step141(&self) { println!("step141"); }
    pub fn step142(&self) { println!("step142"); }
    pub fn step143(&self) { println!("step143"); }
    pub fn step144(&self) { println!("step144"); }
    pub fn step145(&self) { println!("step145"); }
    pub fn step146(&self) { println!("step146"); }
    pub fn step147(&self) { println!("step147"); }
    pub fn step148(&self) { println!("step148"); }
    pub fn step149(&self) { println!("step149"); }
    pub fn step150(&self) { println!("step150"); }
    pub fn step151(&self) { println!("step151"); }
    pub fn step152(&self) { println!("step152"); }
    pub fn step153(&self) { println!("step153"); }
    pub fn step154(&self) { println!("step154"); }
    pub fn step155(&self) { println!("step155"); }
    pub fn step156(&self) { println!("step156"); }
    pub fn step157(&self) { println!("step157"); }
    pub fn step158(&self) { println!("step158"); }
    pub fn step159(&self) { println!("step159"); }
    pub fn step160(&self) { println!("step160"); }
    pub fn step161(&self) { println!("step161"); }
    pub fn step162(&self) { println!("step162"); }
    pub fn step163(&self) { println!("step163"); }
    pub fn step164(&self) { println!("step164"); }
    pub fn step165(&self) { println!("step165"); }
    pub fn step166(&self) { println!("step166"); }
    pub fn step167(&self) { println!("step167"); }
    pub fn step168(&self) { println!("step168"); }
    pub fn step169(&self) { println!("step169"); }
    pub fn step170(&self) { println!("step170"); }
    pub fn step171(&self) { println!("step171"); }
    pub fn step172(&self) { println!("step172"); }
    pub fn step173(&self) { println!("step173"); }
    pub fn step174(&self) { println!("step174"); }
    pub fn step175(&self) { println!("step175"); }
    pub fn step176(&self) { println!("step176"); }
    pub fn step177(&self) { println!("step177"); }
    pub fn step178(&self) { println!("step178"); }
    pub fn step179(&self) { println!("step179"); }
    pub fn step180(&self) { println!("step180"); }
    pub fn step181(&self) { println!("step181"); }
    pub fn step182(&self) { println!("step182"); }
    pub fn step183(&self) { println!("step183"); }
    pub fn step184(&self) { println!("step184"); }
    pub fn step185(&self) { println!("step185"); }
    pub fn step186(&self) { println!("step186"); }
    pub fn step187(&self) { println!("step187"); }
    pub fn step188(&self) { println!("step188"); }
    pub fn step189(&self) { println!("step189"); }
    pub fn step190(&self) { println!("step190"); }
    pub fn step191(&self) { println!("step191"); }
    pub fn step192(&self) { println!("step192"); }
    pub fn step193(&self) { println!("step193"); }
    pub fn step194(&self) { println!("step194"); }
    pub fn step195(&self) { println!("step195"); }
    pub fn step196(&self) { println!("step196"); }
    pub fn step197(&self) { println!("step197"); }
    pub fn step198(&self) { println!("step198"); }
    pub fn step199(&self) { println!("step199"); }
    pub fn step200(&self) { println!("step200"); }
    pub fn step201(&self) { println!("step201"); }
    pub fn step202(&self) { println!("step202"); }
    pub fn step203(&self) { println!("step203"); }
    pub fn step204(&self) { println!("step204"); }
    pub fn step205(&self) { println!("step205"); }
    pub fn step206(&self) { println!("step206"); }
    pub fn step207(&self) { println!("step207"); }
    pub fn step208(&self) { println!("step208"); }
    pub fn step209(&self) { println!("step209"); }
    pub fn step210(&self) { println!("step210"); }
    pub fn step211(&self) { println!("step211"); }
    pub fn step212(&self) { println!("step212"); }
    pub fn step213(&self) { println!("step213"); }
    pub fn step214(&self) { println!("step214"); }
    pub fn step215(&self) { println!("step215"); }
    pub fn step216(&self) { println!("step216"); }
    pub fn step217(&self) { println!("step217"); }
    pub fn step218(&self) { println!("step218"); }
    pub fn step219(&self) { println!("step219"); }
    pub fn step220(&self) { println!("step220"); }
    pub fn step221(&self) { println!("step221"); }
    pub fn step222(&self) { println!("step222"); }
    pub fn step223(&self) { println!("step223"); }
    pub fn step224(&self) { println!("step224"); }
    pub fn step225(&self) { println!("step225"); }
    pub fn step226(&self) { println!("step226"); }
    pub fn step227(&self) { println!("step227"); }
    pub fn step228(&self) { println!("step228"); }
    pub fn step229(&self) { println!("step229"); }
    pub fn step230(&self) { println!("step230"); }
    pub fn step231(&self) { println!("step231"); }
    pub fn step232(&self) { println!("step232"); }
    pub fn step233(&self) { println!("step233"); }
    pub fn step234(&self) { println!("step234"); }
    pub fn step235(&self) { println!("step235"); }
    pub fn step236(&self) { println!("step236"); }
    pub fn step237(&self) { println!("step237"); }
    pub fn step238(&self) { println!("step238"); }
    pub fn step239(&self) { println!("step239"); }
    pub fn step240(&self) { println!("step240"); }
    pub fn step241(&self) { println!("step241"); }
    pub fn step242(&self) { println!("step242"); }
    pub fn step243(&self) { println!("step243"); }
    pub fn step244(&self) { println!("step244"); }
    pub fn step245(&self) { println!("step245"); }
    pub fn step246(&self) { println!("step246"); }
    pub fn step247(&self) { println!("step247"); }
    pub fn step248(&self) { println!("step248"); }
    pub fn step249(&self) { println!("step249"); }
    pub fn step250(&self) { println!("step250"); }
    pub fn step251(&self) { println!("step251"); }
    pub fn step252(&self) { println!("step252"); }
    pub fn step253(&self) { println!("step253"); }
    pub fn step254(&self) { println!("step254"); }
    pub fn step255(&self) { println!("step255"); }
    pub fn step256(&self) { println!("step256"); }
    pub fn step257(&self) { println!("step257"); }
    pub fn step258(&self) { println!("step258"); }
    pub fn step259(&self) { println!("step259"); }
    pub fn step260(&self) { println!("step260"); }
}
