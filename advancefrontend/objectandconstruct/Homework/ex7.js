function Book(title, author, price, isAvailable) {

    // Initialize instance properties
    this.title=title;
    this.author=author;
    this.price=price;
    this.isAvailable=isAvailable;
}

// Add displayBook() to Book.prototype
Book.prototype.displayBook=function()
{
    console.log("Name of Book is ",this.title,"Price of book is ",this.price);
}

// Add borrowBook() to Book.prototype
Book.prototype.borrowBook=function()
{
    if(this.isAvailable)
    {
        this.isAvailable=false;
        console.log("Book borrowed is",this.title);
    }
    else 
    {
        console.log("Book is not available");
    }
    
}

// Add returnBook() to Book.prototype
Book.prototype.returnBook=function()
{
    if(this.isAvailable)
    {
        this.isAvailable=true;
        console.log("Book returned is",this.title);
    }
    else {
        console.log("Book is already available");
    }
}

// Create five book instances
let book1=new Book("Mrutunjay","Shivaji Sawant",100,"Yes");
let book2=new Book("Shriman Yogi","Ranjit Desai",200,"No");
let book3=new Book("Wings of Fire","Dr. APJ Abdul Kalam",300,"Yes");
let book4=new Book("Yugandhar","Shivaji Sawant",400,"No");
let book5=new Book("Chhava","Shivaji Sawant",500,"Yes");

// Perform borrowing and returning operations
book1.borrowBook();
book2.returnBook();

book1.borrowBook();
book2.returnBook();
book3.borrowBook();
book4.returnBook();
book5.borrowBook();

// Display all book details
console.log(book1.displayBook===book2.displayBook);
console.log(book1.borrowBook===book2.borrowBook);
console.log(book1.returnBook===book2.returnBook);