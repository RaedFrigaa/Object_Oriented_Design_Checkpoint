class User {
  constructor(id, name, role) {
    if (new.target === User) throw new Error("User is abstract");
    this.id = id;
    this.name = name;
    this.role = role;
    this.notifications = [];
  }

  notify(message) {
    this.notifications = [...this.notifications, message];
  }
}

class Student extends User {
  constructor(id, name) {
    super(id, name, "Student");
  }
}

class Teacher extends User {
  constructor(id, name) {
    super(id, name, "Teacher");
  }
}

export class UserFactory {
  static create(type, id, name) {
    return type === "teacher" ? new Teacher(id, name) : new Student(id, name);
  }
}

class Book {
  constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.available = true;
  }
}

class BorrowTransaction {
  constructor(id, user, book) {
    this.id = id;
    this.user = user;
    this.book = book;
    this.returned = false;
    this.overdue = false;
  }
}

class LibrarySystem {
  constructor() {
    if (LibrarySystem.instance) return LibrarySystem.instance;

    this.users = [];
    this.books = [];
    this.transactions = [];
    this.nextUserId = 1;
    this.nextBookId = 1;
    this.nextTransactionId = 1;

    this.createUser("student", "Maya");
    this.createUser("teacher", "Dr. Lee");
    this.addBook("Clean Code", "Robert C. Martin");
    this.addBook("The Pragmatic Programmer", "Andrew Hunt");
    this.borrowBook(1, 1);

    LibrarySystem.instance = this;
  }

  static getInstance() {
    return LibrarySystem.instance ?? new LibrarySystem();
  }

  createUser(type, name) {
    const user = UserFactory.create(type, this.nextUserId++, name);
    this.users.push(user);
    return user;
  }

  addBook(title, author) {
    const book = new Book(this.nextBookId++, title, author);
    this.books.push(book);
    return book;
  }

  borrowBook(userId, bookId) {
    const user = this.users.find((entry) => entry.id === userId);
    const book = this.books.find(
      (entry) => entry.id === bookId && entry.available,
    );
    if (!user || !book) return null;

    book.available = false;
    const loan = new BorrowTransaction(this.nextTransactionId++, user, book);
    this.transactions.push(loan);
    return loan;
  }

  returnBook(transactionId) {
    const loan = this.transactions.find((entry) => entry.id === transactionId);
    if (!loan || loan.returned) return false;

    loan.returned = true;
    loan.book.available = true;
    return true;
  }

  markOverdue(transactionId) {
    const loan = this.transactions.find((entry) => entry.id === transactionId);
    if (!loan || loan.returned) return false;

    loan.overdue = true;
    loan.user.notify(`${loan.book.title} is overdue.`);
    return true;
  }
}

export const library = LibrarySystem.getInstance();
