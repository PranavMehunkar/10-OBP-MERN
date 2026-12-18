class LibraryMember {

    // Declare private field
    #borrowedBooks;

    constructor(name, memberId) {
        this.name = name;
        this.memberId = memberId;
        this.#borrowedBooks = 0;
    }

    // Create borrowedBooks getter
    get borrowedBooks() {
        return this.#borrowedBooks;
    }

    // Create borrowBook() method
    borrowBook() {
        this.#borrowedBooks++;
        console.log(this.name, "borrowed a book successfully!");
    }

    // Create returnBook() method
    returnBook() {
        if (this.#borrowedBooks > 0) {
            this.#borrowedBooks--;
            console.log(this.name, "returned a book successfully!");
        } else {
            console.log("No books to return!");
        }
    }

    // Create static getTotalMembers() method
    static getTotalMembers(members) {
        return members.length;
    }
}


class PremiumMember extends LibraryMember {

    constructor(name, memberId, membershipDuration) {

        // Call parent constructor
        super(name, memberId);

        this.membershipDuration = membershipDuration;
    }

    // Override borrowBook()
    borrowBook() {
        if (this.borrowedBooks < 5) {
            super.borrowBook();
        } else {
            console.log("Premium borrowing limit reached!");
        }
    }
}


// Create regular and premium members
const member1 = new LibraryMember("Rahul", 101);

const member2 = new LibraryMember("Amit", 102);

const premium1 = new PremiumMember("Priya", 103, "12 Months");


// Store members inside an array
const members = [member1, member2, premium1];


// Perform borrowing operations
member1.borrowBook();
member1.borrowBook();

member2.borrowBook();

premium1.borrowBook();
premium1.borrowBook();
premium1.borrowBook();
premium1.borrowBook();
premium1.borrowBook();
premium1.borrowBook();


// Perform returning operations
member1.returnBook();
premium1.returnBook();


// Display member information
console.log("----- Member Details -----");

console.log("Name:", member1.name);
console.log("Member ID:", member1.memberId);
console.log("Borrowed Books:", member1.borrowedBooks);

console.log("--------------------------");

console.log("Name:", member2.name);
console.log("Member ID:", member2.memberId);
console.log("Borrowed Books:", member2.borrowedBooks);

console.log("--------------------------");

console.log("Name:", premium1.name);
console.log("Member ID:", premium1.memberId);
console.log("Membership Duration:", premium1.membershipDuration);
console.log("Borrowed Books:", premium1.borrowedBooks);


// Test static method
console.log("Total Library Members:", LibraryMember.getTotalMembers(members));
