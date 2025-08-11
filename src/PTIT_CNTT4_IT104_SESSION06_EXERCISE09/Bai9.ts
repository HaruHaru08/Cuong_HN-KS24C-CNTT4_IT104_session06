class _Book {
    private id: number;
    private title: string;
    private author: string;
    private stock: number;
    private status: string;

    constructor(id: number, title: string, author: string, stock: number, status: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }

    getId(): number {
        return this.id;
    }
    getTitle(): string {
        return this.title;
    }
    getAuthor(): string {
        return this.author;
    }
    getStock(): number {
        return this.stock;
    }
    getStatus(): string {
        return this.status;
    }
}

class _LendedBook {
    private memberId: number;
    private bookId: number;
    private dueDate: Date;

    constructor(memberId: number, bookId: number, dueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class _Member {
    private id: number;
    private name: string;
    private contact: string;
    private lendedBooks: _LendedBook[] = [];
    private isActive: boolean;

    constructor(id: number, name: string, contact: string, isActive: boolean = true) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.isActive = isActive;
    }

    getId(): number {
        return this.id;
    }
    getName(): string {
        return this.name;
    }
    getContact(): string {
        return this.contact;
    }
    getStatus(): boolean {
        return this.isActive;
    }
    setStatus(status: boolean): void {
        this.isActive = status;
    }
}

class _Library {
    private books: _Book[] = [];
    private members: _Member[] = [];

    addBook(book: _Book): void {
        this.books.push(book);
    }

    showBooks(): void {
        console.log("\nDanh sách sách:");
        for (const i in this.books) {
            let b = this.books[i];
            console.log(
                `ID: ${b.getId()}, Title: ${b.getTitle()}, Author: ${b.getAuthor()}, Stock: ${b.getStock()}, Status: ${b.getStatus()}`
            );
        }
    }

    registerMember(id: number, name: string, contact: string): void {
        const newMember = new _Member(id, name, contact, true);
        this.members.push(newMember);
        console.log(`Đã đăng ký thành viên: ${name}`);
    }

    blockMember(memberId: number): void {
        const member = this.members.find(m => m.getId() === memberId);
        if (member) {
            member.setStatus(false);
            console.log(`Thành viên ${member.getName()} đã bị khóa.`);
        } else {
            console.log("Không tìm thấy thành viên.");
        }
    }

    showMembers(): void {
        console.log("\nDanh sách thành viên:");
        for (const m of this.members) {
            console.log(
                `ID: ${m.getId()}, Tên: ${m.getName()}, Liên hệ: ${m.getContact()}, Trạng thái: ${m.getStatus() ? "Đang hoạt động" : "Bị khóa"}`
            );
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
