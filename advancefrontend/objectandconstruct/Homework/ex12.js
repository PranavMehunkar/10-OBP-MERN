function LibraryBook(bookId, title, author, category, isAvailable) {

    // Initialize instance properties
    this.bookId = bookId;
    this.title = title;
    this.author = author;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Add displayDetails() to LibraryBook.prototype
LibraryBook.prototype.displayDetails = function() {
    console.log("Book ID: " + this.bookId);
    console.log("Title: " + this.title);
    console.log("Author: " + this.author);
    console.log("Category: " + this.category);
    console.log("Availability: " + (this.isAvailable ? "Available" : "Borrowed"));
};

// Add borrowBook() to LibraryBook.prototype
LibraryBook.prototype.borrowBook = function() {
    if (this.isAvailable) {
        this.isAvailable = false;
        console.log(this.title + " borrowed successfully.");
    }
    else {
        console.log(this.title + " is already borrowed.");
    }
};

// Add returnBook() to LibraryBook.prototype
LibraryBook.prototype.returnBook = function() {
    if (!this.isAvailable) {
        this.isAvailable = true;
        console.log(this.title + " returned successfully.");
    }
    else {
        console.log(this.title + " is already available.");
    }
};

// Add changeCategory() to LibraryBook.prototype
LibraryBook.prototype.changeCategory = function(newCategory) {
    this.category = newCategory;

    console.log(this.title + "'s category changed to " + newCategory);
};

// Create six book instances
const book1 = new LibraryBook(101, "The Alchemist", "Paulo Coelho", "Fiction", true);

const book2 = new LibraryBook(102, "Wings of Fire", "A.P.J. Abdul Kalam", "Biography", true);

const book3 = new LibraryBook(103, "Atomic Habits", "James Clear", "Self Help", true);

const book4 = new LibraryBook(104, "Rich Dad Poor Dad", "Robert Kiyosaki", "Finance", false);

const book5 = new LibraryBook(105, "The Power of Now", "Eckhart Tolle", "Spirituality", true);

const book6 = new LibraryBook(106, "Ikigai", "Hector Garcia", "Lifestyle", true);


// Perform library operations
console.log("===== LIBRARY OPERATIONS =====");

// Borrow at least two books
book1.borrowBook();
book2.borrowBook();

// Return one borrowed book
book1.returnBook();

// Change category of another book
book3.changeCategory("Personal Development");

// Additional operation
book4.borrowBook();

console.log("------------------------------");

// Display all book details
console.log("===== FINAL BOOK DETAILS =====");

book1.displayDetails();
console.log("------------------------------");

book2.displayDetails();
console.log("------------------------------");

book3.displayDetails();
console.log("------------------------------");

book4.displayDetails();
console.log("------------------------------");

book5.displayDetails();
console.log("------------------------------");

book6.displayDetails();
console.log("------------------------------");


// Verify shared prototype methods
console.log("===== PROTOTYPE VERIFICATION =====");

console.log(book1.displayDetails === book2.displayDetails);
console.log(book1.borrowBook === book2.borrowBook);
console.log(book1.returnBook === book2.returnBook);
