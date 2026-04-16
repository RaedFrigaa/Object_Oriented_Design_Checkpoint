import { useState } from "react";
import { library } from "./library";

function App() {
  const [, setVersion] = useState(0);
  const [userName, setUserName] = useState("Ava");
  const [bookTitle, setBookTitle] = useState("Clean Code");
  const [bookAuthor, setBookAuthor] = useState("Robert C. Martin");

  const refresh = () => setVersion((value) => value + 1);

  const addStudent = () => {
    library.createUser("student", userName || "Student");
    refresh();
  };

  const addTeacher = () => {
    library.createUser("teacher", userName || "Teacher");
    refresh();
  };

  const addBook = () => {
    library.addBook(bookTitle || "Untitled", bookAuthor || "Unknown");
    refresh();
  };

  const borrowFirstAvailable = () => {
    const user = library.users[0];
    const book = library.books.find((entry) => entry.available);
    if (user && book) library.borrowBook(user.id, book.id);
    refresh();
  };

  const returnFirstLoan = () => {
    const loan = library.transactions.find((entry) => !entry.returned);
    if (loan) library.returnBook(loan.id);
    refresh();
  };

  const markOverdue = () => {
    const loan = library.transactions.find((entry) => !entry.returned);
    if (loan) library.markOverdue(loan.id);
    refresh();
  };

  const notifications = library.users.flatMap((user) => user.notifications);

  return (
    <main className="app-shell">
      <header className="hero-card">
        <p className="eyebrow">Object-Oriented Design</p>
        <h1>Library System</h1>
        <p>
          Singleton library core, Factory-created users, and a simple overdue
          notification flow.
        </p>
      </header>

      <section className="grid">
        <article className="card">
          <h2>Add users</h2>
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <div className="row">
            <button onClick={addStudent}>Add Student</button>
            <button onClick={addTeacher}>Add Teacher</button>
          </div>
        </article>

        <article className="card">
          <h2>Add books</h2>
          <input
            value={bookTitle}
            onChange={(e) => setBookTitle(e.target.value)}
          />
          <input
            value={bookAuthor}
            onChange={(e) => setBookAuthor(e.target.value)}
          />
          <button onClick={addBook}>Add Book</button>
        </article>

        <article className="card">
          <h2>Borrowing</h2>
          <div className="row">
            <button onClick={borrowFirstAvailable}>Borrow</button>
            <button onClick={returnFirstLoan}>Return</button>
            <button onClick={markOverdue}>Flag Overdue</button>
          </div>
        </article>
      </section>

      <section className="grid two-up">
        <article className="card">
          <h2>Users</h2>
          <ul>
            {library.users.map((user) => (
              <li key={user.id}>
                {user.role}: {user.name}
              </li>
            ))}
          </ul>
        </article>

        <article className="card">
          <h2>Books</h2>
          <ul>
            {library.books.map((book) => (
              <li key={book.id}>
                {book.title} by {book.author}{" "}
                {book.available ? "(available)" : "(borrowed)"}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card">
        <h2>Transactions and alerts</h2>
        <ul>
          {library.transactions.map((loan) => (
            <li key={loan.id}>
              {loan.user.name} borrowed {loan.book.title}{" "}
              {loan.returned ? "(returned)" : "(open)"}
              {loan.overdue ? " - overdue" : ""}
            </li>
          ))}
        </ul>
        <ul>
          {notifications.map((message, index) => (
            <li key={`${message}-${index}`}>{message}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
