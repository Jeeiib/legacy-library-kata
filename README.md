# 📚 Legacy Library Kata (Java · TypeScript · PHP · Rust)

Une application de bibliothèque (emprunts, réservations, petite API REST) écrite **volontairement mal** : elle viole les principes de la programmation orientée objet, SOLID, le clean code, et il lui manque des design patterns.

Le kata se déroule en **deux parties** :

1. **Les tests** : avant de toucher au code, on pose un filet de sécurité. D'abord de façon **guidée** (les règles et les noms des tests sont fournis), puis **libre**.
2. **Le refactoring** : on nettoie le code (SOLID, design patterns, clean code) en relançant les tests à chaque étape pour être sûr de ne rien casser.

Le même projet existe en **quatre langages** : choisissez celui avec lequel vous êtes le plus à l'aise. Le code, les règles, les tests et les bugs sont les mêmes partout.

## Choisissez votre langage

| Langage | Dossier | Prérequis | Installer | Lancer l'API | Tests unitaires | Tests d'intégration |
|---|---|---|---|---|---|---|
| Java (Spring Boot) | [`java/`](java) | JDK 21+, Maven | — | `mvn spring-boot:run` | `mvn test` | `mvn verify` ¹ |
| TypeScript (Express) | [`typescript/`](typescript) | Node.js 22+ | `npm install` | `npm start` | `npm run test:unit` | `npm run test:integration` |
| PHP (Slim) | [`php/`](php) | PHP 8.2+, Composer | `composer install` | `composer start` | `composer test:unit` | `composer test:integration` |
| Rust (axum) | [`rust/`](rust) | Rust stable (cargo) | — | `cargo run` | `cargo test --lib` | `cargo test --test '*'` |

Toutes les commandes se lancent depuis le dossier du langage. L'API écoute sur `http://localhost:8080`. Pour tout lancer d'un coup : `mvn verify`, `npm test`, `composer test` ou `cargo test`.

¹ Avec Maven, les tests unitaires (`*Test`) sont lancés pendant la phase `test`, et les tests d'intégration (`*IT`) pendant la phase `verify`, donc **après** les tests unitaires.

### Où est le code ?

```
java/        src/main/java/com/legacylibrary/   tests : src/test/java/com/legacylibrary/*Test.java (unitaires)
                                                        src/test/java/com/legacylibrary/*IT.java   (intégration)
typescript/  src/                               tests : tests/unit/ et tests/integration/
php/         src/                               tests : tests/Unit/ et tests/Integration/
rust/        src/                               tests unitaires : src/tests/ · tests d'intégration : tests/
```

### Un même code, quatre langages

| Java | TypeScript | PHP | Rust |
|---|---|---|---|
| `null` | `null` | `null` | `None` (`Option`) |
| une exception (`RuntimeException`) | une erreur (`Error`) | une exception (`RuntimeException`) | `Err(message)` (`Result`) |
| `EBook extends Book` | `EBook extends Book` | `EBook extends Book` | un `Book` dont le `format` est rempli (pas d'héritage en Rust) |
| `System.out.println` | `console.log` | `error_log` | `println!` |
| `createLoan`, `findBook`… | `createLoan`, `findBook`… | `createLoan`, `findBook`… | `create_loan`, `find_book`… |

> **En Rust**, `create_loan` renvoie un `Result<Option<Loan>, String>` : `Ok(Some(emprunt))` quand l'emprunt est créé, `Ok(None)` quand il ne se passe rien, `Err(message)` quand il est refusé. Et comme la « base de données » est une variable globale, le fichier `.cargo/config.toml` oblige les tests à s'exécuter un par un.

---

# Partie 1 · Les tests

Avant de modifier du code legacy, on écrit des tests : c'est le **filet de sécurité** qui permettra de refactorer sans peur. Pas besoin de lire les 465 lignes de `LibraryManager` pour commencer : **toutes les règles sont écrites ci-dessous**.

## Les données de départ

Au démarrage, la bibliothèque contient :

| Utilisateurs | Livres |
|---|---|
| **Alice**, étudiante (`STUDENT`) | **Clean Code** (ISBN `123-456`), disponible |
| **Bob**, enseignant (`TEACHER`) | **Effective Java** (ISBN `999-888`), livre numérique (PDF) |

Toutes ces données sont stockées dans des listes **globales** (`DatabaseHelper`), partagées par tous les tests. C'est pourquoi chaque test commence par remettre la « base de données » dans son état de départ (`DatabaseHelper.reset()`). Cette remise à zéro est déjà écrite pour vous.

Pour ajouter des données dans un test (la partie *Arrange*), utilisez l'aide **`TestData`** : `addBook("111")`, `addEBook("222")`, `addUser("Gaston", "GUEST")`. En TypeScript, `TestData.daysBetween(date1, date2)` compte aussi les jours entre deux dates.

| Langage | Où est `TestData` ? | Comment l'utiliser |
|---|---|---|
| Java | `src/test/java/com/legacylibrary/TestData.java` | `TestData.addBook("111");` |
| TypeScript | `tests/TestData.ts` | `import { TestData } from '../TestData.js';` puis `TestData.addBook('111');` |
| PHP | `tests/TestData.php` | `use LegacyLibrary\Tests\TestData;` puis `TestData::addBook('111');` |
| Rust | `src/tests/test_data.rs` | `use super::test_data;` puis `test_data::add_book("111");` |

## 0. Lancez les tests

Sur un clone tout neuf, **tout est vert** : seuls les tests d'exemple s'exécutent. Les tests à écrire sont marqués *skipped*, *todo*, *incomplete* ou *ignored* selon le langage. Commencez par **lire les tests d'exemple** : ils montrent la structure *Arrange / Act / Assert* et les outils de votre langage.

Pour activer un test à écrire :

| Langage | Test à écrire | Pour l'activer |
|---|---|---|
| Java | `@Disabled("À écrire")` + `fail("Test à écrire")` | supprimez `@Disabled` et `fail(...)`, écrivez le test |
| TypeScript | `it.todo('…')` | remplacez par `it('…', () => { … })` |
| PHP | `$this->markTestIncomplete('Test à écrire')` | supprimez cette ligne, écrivez le test |
| Rust | `#[ignore = "à écrire"]` + `todo!()` | supprimez `#[ignore]` et `todo!()`, écrivez le test |

Avancez **un test à la fois** et relancez les tests à chaque fois.

## Partie 1A · Guidée

Chaque étape correspond à un fichier de tests. Les noms des tests sont déjà écrits : chacun correspond à une règle ci-dessous.

### Étape 1 · Échauffement : les calculs
Fichier : `CalculationTest` · `Calculation.test.ts` · `CalculationTest.php` · `calculation.rs`

`LibraryManager` contient aussi quatre fonctions de calcul (`add`, `sub`, `mul`, `div`). Ce sont les plus faciles à tester : on leur donne deux nombres, elles renvoient un résultat.
- `div` fait une **division entière** : les décimales sont perdues (7 / 2 = 3).
- **Diviser par zéro est refusé** : une erreur doit être levée.

### Étape 2 · Rechercher un livre ou un utilisateur
Fichier : `SearchTest` · `Search.test.ts` · `SearchTest.php` · `search.rs`

- `findBook(isbn)` renvoie le livre qui a cet ISBN, ou **rien** (`null` / `None`) s'il n'existe pas.
- `findUser(nom)` renvoie l'utilisateur qui a ce nom, ou **rien** s'il n'existe pas.

### Étape 3 · Emprunter un livre
Fichier : `LoanTest` · `Loan.test.ts` · `LoanTest.php` · `loan.rs`

`createLoan(isbn, nom)` :
- Quand tout va bien, il **renvoie l'emprunt** (le livre et l'utilisateur), et :
  - le livre devient **indisponible** (`isBorrowed` vaut vrai) ;
  - l'emprunt apparaît dans les emprunts de l'utilisateur (`listLoansFor(nom)`) ;
  - la **date de retour** est dans **14 jours**.
- Avec un **livre inconnu**, un **utilisateur inconnu** ou un **livre déjà emprunté**, il ne renvoie **rien** (`null` / `Ok(None)`).
- Un **livre numérique** ne peut pas être emprunté : une **erreur** est levée.

### Étape 4 · Les limites d'emprunt
Fichier : `LoanLimitsTest` · `LoanLimits.test.ts` · `LoanLimitsTest.php` · `loan_limits.rs`

| Type d'utilisateur | Code | Emprunts maximum |
|---|---|---|
| Étudiant | `STUDENT` | 3 |
| Enseignant | `TEACHER` | 5 |
| Bibliothécaire | `LIBRARIAN` | 10 |
| Invité | `GUEST` | 1 |

- Au-delà, l'emprunt est refusé avec une **erreur**, et le livre **reste disponible**.

> 💡 Il n'y a que 2 livres au départ : utilisez `TestData` pour en ajouter, et pour créer un invité ou un bibliothécaire.

### Étape 5 · Réserver un livre
Fichier : `ReservationTest` · `Reservation.test.ts` · `ReservationTest.php` · `reservation.rs`

`reserve(isbn, nom)` renvoie vrai si la réservation est acceptée, faux sinon :
- On peut réserver un livre **emprunté par quelqu'un d'autre** → vrai.
- On ne peut pas réserver un livre **disponible** (il suffit de l'emprunter !) → faux.
- On ne peut pas réserver un livre **inconnu** → faux.
- On ne peut pas réserver un livre qu'on a **soi-même emprunté** → faux.

### Étape 6 · L'API (tests d'intégration)
Fichier : `LibraryApiIT` · `tests/integration/LibraryApi.test.ts` · `tests/Integration/LibraryApiTest.php` · `tests/library_api.rs`

Cette fois, on ne teste plus une méthode : on envoie de **vraies requêtes HTTP** à l'application, qui passent par le controller, le manager et les données. Pas besoin de démarrer le serveur : l'outil de test s'en charge.

| Requête | Réponse attendue |
|---|---|
| `POST /loans` avec `{"isbn": "123-456", "userName": "Alice"}` | `200` et l'emprunt en JSON |
| `GET /books` | `200` et la liste des livres |
| `GET /users/{name}/loans` | `200` et la liste des emprunts de l'utilisateur (vide s'il n'en a aucun) |
| `GET /users/{name}/loans` pour un utilisateur **inconnu** | **`404`** |
| `GET /users` | `200` et la liste des utilisateurs |

### Chassez les bugs 🐛

**Trois bugs** se cachent dans le code. Si vous écrivez vos tests d'après les règles ci-dessus, certains vont échouer. Quand c'est le cas :

1. **Relisez la règle** : est-ce votre test qui se trompe, ou le code ?
2. Si le test est juste, **corrigez le code, pas le test**.

Indice : deux bugs peuvent être trouvés par des tests unitaires. Le troisième **ne peut être trouvé que par un test d'intégration** : réfléchissez à pourquoi.

À la fin de la partie 1A, tous les tests doivent être verts, sans aucun test désactivé.

### Aide-mémoire des assertions

| Je veux vérifier… | Java (JUnit) | TypeScript (Vitest) | PHP (PHPUnit) | Rust |
|---|---|---|---|---|
| une égalité | `assertEquals(attendu, obtenu)` | `expect(obtenu).toBe(attendu)` | `self::assertSame(attendu, obtenu)` | `assert_eq!(obtenu, attendu)` |
| que c'est vrai / faux | `assertTrue(x)` / `assertFalse(x)` | `expect(x).toBe(true)` | `self::assertTrue($x)` | `assert!(x)` / `assert!(!x)` |
| qu'il n'y a « rien » | `assertNull(x)` | `expect(x).toBeNull()` | `self::assertNull($x)` | `assert!(x.is_none())` |
| la taille d'une liste | `assertEquals(3, liste.size())` | `expect(liste).toHaveLength(3)` | `self::assertCount(3, $liste)` | `assert_eq!(liste.len(), 3)` |
| une erreur | `assertThrows(RuntimeException.class, () -> appel())` | `expect(() => appel()).toThrow()` | `$this->expectException(\Throwable::class);` **avant** l'appel | `assert!(resultat.is_err())` |
| un plantage | (comme une erreur) | (comme une erreur) | (comme une erreur) | `#[should_panic]` au-dessus du test |

Pour les tests d'API, inspirez-vous des deux tests d'exemple de l'étape 6 : ils montrent comment envoyer une requête `GET` et une requête `POST` avec du JSON, puis lire la réponse.

## Partie 1B · Libre

Cette fois, **plus de noms de tests** : à vous de décider quoi tester, et de nommer vos tests pour qu'ils décrivent un comportement. Ajoutez-les dans les fichiers existants ou dans de nouveaux fichiers.

> **Tests de caractérisation.** Dans la partie 1A, les règles venaient de la bibliothèque (le « client ») : quand le code ne les respectait pas, c'était un bug à corriger. Ici, il n'y a plus de règles écrites : vous **découvrez** ce que fait le code. Écrivez des tests qui décrivent ce qu'il fait **aujourd'hui**, même si c'est étrange. Si vous pensez que c'est un bug, dites-le dans le nom du test ou en commentaire (`// BUG ?`), mais ne le corrigez pas tout de suite : ce sera le travail de la partie 2.

Quelques pistes :

1. **Lire un test existant.** `LibraryControllerTest` (le test d'origine du projet) passe… mais que vérifie-t-il vraiment ? Renforcez ses assertions.
2. **Le code dupliqué.** `doStuff` ressemble beaucoup à `createLoan`. Écrivez des tests qui montrent ce qui les différencie. Un invité peut-il dépasser sa limite en passant par `doStuff` ?
3. **`processLoan`**, une troisième façon d'emprunter : vérifie-t-elle les limites d'emprunt ? Peut-on emprunter un livre numérique avec ?
4. **`Book.borrow` appelé directement**, sans passer par le manager : que se passe-t-il quand un étudiant emprunte un 4ᵉ livre ? L'emprunt est-il quand même enregistré ?
5. **L'aléatoire.** Écrivez un test pour `computeFine`, puis lancez-le dix fois. Pourquoi est-il impossible de le tester de façon fiable ? Que faudrait-il changer dans le code ?
6. **L'état global.** Dans une classe de tests, supprimez la remise à zéro (`@BeforeEach`, `beforeEach`, `setUp` ou `DatabaseHelper::reset()`). En Rust, supprimez aussi la ligne `RUST_TEST_THREADS` de `.cargo/config.toml`. Relancez **tous** les tests, plusieurs fois. Que se passe-t-il, et pourquoi ?
7. **L'API.** Que renvoie `GET /users` ? Est-ce raisonnable d'exposer tout ça ? Que répond `POST /loans` avec un livre inconnu, ou pour un utilisateur qui a atteint sa limite ? Est-ce une bonne API ?
8. **La couverture de code.** Mesurez-la (JaCoCo, `vitest --coverage`, `phpunit --coverage-text` avec Xdebug/PCOV, `cargo llvm-cov`). Quelle part de `LibraryManager` est couverte ? Faut-il vraiment tester `step1()` … `step260()` ?

Objectif : **au moins 5 tests de votre choix**, dont **un test d'API**.

---

# Partie 2 · Le refactoring

Maintenant que les tests sont en place, vous pouvez transformer le code. La règle d'or : **avancez à petits pas et relancez les tests après chaque modification**. S'ils restent verts, vous n'avez rien cassé.

> 💡 Quand vous découpez `LibraryManager`, certains tests unitaires devront suivre le code déplacé. Les tests d'API, eux, restent valables quoi qu'il arrive : ils ne connaissent que les requêtes HTTP. Et les tests de caractérisation de la partie 1B vous diront si un changement de comportement était voulu ou non.

## 🔍 Les problèmes présents

| Type | Exemple | Où ? |
|---|---|---|
| POO | Attributs publics | `Book`, `User` |
| SRP | Classe « Dieu » | `LibraryManager` (plus de 400 lignes) |
| OCP | Règles en dur selon le type d'utilisateur | `createLoan()` |
| LSP | Un livre numérique qui refuse d'être emprunté | `Book` / `EBook` |
| ISP | Interface fourre-tout | `ILibraryUser` |
| DIP | Dépendances créées en dur, état global | `LibraryController`, `DatabaseHelper` |
| Clean code | Méthodes longues, noms obscurs, erreurs avalées en silence | `processLoan()`, `doStuff()`, `step1()`… |
| Design patterns manquants | Pas de Factory pour les livres | création à coups de `if` / `else` |

## 📝 Étapes de refactoring
1. **Encapsulation** : rendre les attributs privés et ajouter des accesseurs.
2. **SRP** : découper `LibraryManager` en services (`BookService`, `UserService`, `LoanService`…).
3. **OCP** : mettre en place le pattern Strategy pour les règles d'emprunt.
4. **LSP** : corriger la hiérarchie `Book` / `EBook`.
5. **ISP** : créer des interfaces spécifiques à chaque rôle.
6. **DIP** : utiliser l'injection de dépendances.
7. **Design patterns** :
   - ajouter une `BookFactory` ;
   - mettre en place le pattern Observer pour les notifications ;
   - créer des DTO pour l'API.
8. **Clean code** :
   - renommer les méthodes et les variables ;
   - découper les méthodes trop longues ;
   - gérer correctement les erreurs.

## 🚀 Idées d'évolution
Une fois le refactoring terminé, vous pouvez ajouter :
1. Un système de réservation avec file d'attente.
2. Une recherche avancée (titre, auteur, catégorie).
3. La gestion des amendes, calculées automatiquement.
4. L'authentification (rôles administrateur / utilisateur).
5. L'import / export des livres en CSV.
6. Des statistiques (livres les plus empruntés).
7. Plusieurs bibliothèques.
8. Un système de recommandation basé sur les emprunts.
9. Des notifications par e-mail.
10. La persistance (fichiers JSON ou base de données).

Pour chacune, écrivez **d'abord le test**, puis le code (TDD).

## 📥 Exemples d'appels à l'API

```bash
# Créer un emprunt
curl -X POST http://localhost:8080/loans \
  -H "Content-Type: application/json" \
  -d '{"isbn":"123-456","userName":"Alice"}'

# Lister les emprunts d'un utilisateur
curl http://localhost:8080/users/Alice/loans

# Lister les livres et les utilisateurs
curl http://localhost:8080/books
curl http://localhost:8080/users
```

## 🔁 Intégration continue et règles du dépôt

Ce fork ne travaille que la version **TypeScript** du kata : les quatre workflows d'origine (un par langage) sont remplacés par une CI unique. Il reprend les règles de mon socle ([Jeeiib/socle-web](https://github.com/Jeeiib/socle-web)), adaptées à TypeScript :

- **CI** (`.github/workflows/ci.yml`) : actionlint, puis dans `typescript/` : `npm ci`, `npm run typecheck`, tests unitaires, tests d'intégration et couverture Vitest (seuil de 80 % des lignes bloquant, réglé dans `typescript/vitest.config.ts`).
- **Sécurité** (`.github/workflows/security.yml`) : gitleaks sur tout l'historique, `npm audit`, Semgrep, CodeQL. Relancé chaque lundi.
- **Dépendances** : Dependabot (npm et GitHub Actions), fusion automatique des mineures et correctifs une fois la CI verte.
- **Branche `main` protégée** (`.github/rulesets/main.json`, appliqué par `scripts/appliquer-ruleset.sh`) : PR obligatoire, squash seul, checks `actionlint` et `tests` requis.
- **Commits** : Conventional Commits, vérifiés par le hook `commit-msg`. Après un clone, activer les hooks une fois :

```bash
git config core.hooksPath .githooks
```

## 📚 Ressources
- [Clean Code - Robert C. Martin](https://www.oreilly.com/library/view/clean-code/9780136083238/)
- [Design Patterns - Gamma et al.](https://en.wikipedia.org/wiki/Design_Patterns)

## 📄 Licence
Ce projet est distribué sous licence MIT. Voir le fichier [LICENSE](LICENSE).
