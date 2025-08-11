class _Book {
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
class _LendedBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class _Member {
    constructor(id, name, contact, isActive = true) {
        this.lendedBooks = [];
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.isActive = isActive;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getContact() {
        return this.contact;
    }
    getStatus() {
        return this.isActive;
    }
    setStatus(status) {
        this.isActive = status;
    }
}
class _Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("\nDanh sách sách:");
        for (const i in this.books) {
            let b = this.books[i];
            console.log(`ID: ${b.getId()}, Title: ${b.getTitle()}, Author: ${b.getAuthor()}, Stock: ${b.getStock()}, Status: ${b.getStatus()}`);
        }
    }
    registerMember(id, name, contact) {
        const newMember = new _Member(id, name, contact, true);
        this.members.push(newMember);
        console.log(`Đã đăng ký thành viên: ${name}`);
    }
    blockMember(memberId) {
        const member = this.members.find(m => m.getId() === memberId);
        if (member) {
            member.setStatus(false);
            console.log(`Thành viên ${member.getName()} đã bị khóa.`);
        }
        else {
            console.log("Không tìm thấy thành viên.");
        }
    }
    showMembers() {
        console.log("\nDanh sách thành viên:");
        for (const m of this.members) {
            console.log(`ID: ${m.getId()}, Tên: ${m.getName()}, Liên hệ: ${m.getContact()}, Trạng thái: ${m.getStatus() ? "Đang hoạt động" : "Bị khóa"}`);
        }
    }
}
let _library = new _Library();
let _book1 = new _Book(1, "Cho tôi xin một vé đi tuổi thơ", "Nguyễn Nhật Ánh", 5, "Available");
let _book2 = new _Book(2, "Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh", 2, "Available");
let _book3 = new _Book(3, "Số Đỏ", "Vũ Trọng Phụng", 1, "Borrowed");
_library.addBook(_book1);
_library.addBook(_book2);
_library.addBook(_book3);
_library.showBooks();
_library.registerMember(1, "Duy", "0123456789");
_library.registerMember(2, "Minh", "0987654321");
_library.showMembers();
_library.blockMember(1);
_library.showMembers();
