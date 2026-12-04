# Student Records Manager

A PHP/MySQL/JavaScript CRUD web app for creating, viewing, updating, and deleting student records.

## Team

| Team Member | Role | Feature / CRUD ownership | Branch |
|---|---|---|---|
| [DINONG, JOSHUEL  M.] | Setup and documentation | Database setup, sample data, and documentation | `feature/setup-docs` |
| [DEJAYCO, LESLIE MAE  E.] | Create feature | Create student records | `feature/create` |
| [DELGRA, MARK DOMINIC  N.] | Read feature | List and search student records | `feature/read` |
| [ESTORES, KATELYN SHERRELL  P.] | Update feature | Update student records | `feature/update` |
| [EVANGELISTA, WILM AAROS  A.] | Delete and styling | Delete student records and application styling | `feature/delete-style` |

## Setup

1. Open a terminal and clone the repository into the Docker PHP source directory:

   ```powershell
   cd C:\docker-php83\src
   git clone https://github.com/kyroijijadas/student-records-crud.git
   ```

2. Start Docker Desktop, then start the PHP/MySQL project stack from your Docker environment. Wait until the web server, MySQL, and phpMyAdmin services are running.

3. Open phpMyAdmin at `http://localhost:8081` (or the phpMyAdmin address configured for your Docker environment) and sign in with the MySQL credentials configured there.

4. Select **Import**, choose `database/database.sql` from the cloned project, and run the import. This creates the `student_records` database and its `students` table.

5. To load the sample records, optionally import `database/seed.sql` the same way.

6. Open the application at [http://localhost:8083/student-records-crud/](http://localhost:8083/student-records-crud/).

The shared PHP database connection in `config/db.php` defaults to MySQL on `localhost` with the `root` user and no password. Adjust those values if your local Docker MySQL configuration differs.

# Student Records Manager

A PHP/MySQL/JavaScript CRUD web app for creating, viewing, updating, and deleting student records.

## Team

| Team Member | Role | Feature / CRUD Ownership | Branch | Assigned PR Reviewer |
| :--- | :--- | :--- | :--- | :--- |
| DINONG, JOSHUEL M. | Team Leader / Setup & Documentation | Database setup, sample data, and documentation | `feature/setup-docs` | EVANGELISTA, WILM AAROS A. |
| DEJAYCO, LESLIE MAE E. | Create Feature | Create student records | `feature/create` | DELGRA, MARK DOMINIC N. |
| DELGRA, MARK DOMINIC N. | Read Feature | List and search student records | `feature/read` | ESTORES, KATELYN SHERRELL P. |
| ESTORES, KATELYN SHERRELL P. | Update Feature | Update student records | `feature/update` | DEJAYCO, LESLIE MAE E. |
| EVANGELISTA, WILM AAROS A. | Delete and Styling | Delete student records and application styling | `feature/delete` | DINONG, JOSHUEL M. |

 
