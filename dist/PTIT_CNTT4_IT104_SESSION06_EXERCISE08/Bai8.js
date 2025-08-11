class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getStock() {
        return this.stock;
    }
    getStatus() {
        return this.status;
    }
}
class Member {
    constructor(id, name, contact, status) {
        this.lendedBooks = [];
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}
class LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        for (const i in this.books) {
            let b = this.books[i];
            console.log(`ID: ${b.getId()}, Title: ${b.getTitle()}, Author: ${b.getAuthor()}, Stock: ${b.getStock()}, Status: ${b.getStatus()}`);
        }
    }
}
let library = new Library();
let book1 = new Book(1, "Cho tôi xin một vé đi tuổi thơ", "Nguyễn Nhật Ánh", 5, "Available");
let book2 = new Book(2, "Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh", 2, "Available");
let book3 = new Book(3, "Số Đỏ", "Vũ Trọng Phụng", 1, "Borrowed");
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
console.log("Danh sách sách trong thư viện:");
library.showBooks();
