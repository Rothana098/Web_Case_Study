let cart = [];

cart.push("Milk", "Bread", "Eggs", "Tomato");

cart.pop();

for (let item of cart) {
    console.log(item);
}

cart.forEach((item) => console.log(item));

const simpleLibrary = {
    name: "My Book Shelf",
    books: [],
    addBook (title, author, available) {
        const newBook = {
            title: title,
            author: author,
            available: true
        }
        this.books.push(newBook);
        return "Book added successfullt"
    },
    borrowBook (title) {
        const book = this.books.find(b => b.title == title)
        if (book) return "Book Not Found";
        if(!book.available) return "Book already borrowed out";
        book.available = false;
        return `You borrowed "${title}"` 
    },
    returnBook (title) {
        const book = this.books.find(b => b.title == title)
        if (!book) return "This book doesn't belong to us";
        if (book.available) return "This book was not borrowed out";
        book.available = true;
        return `Thanks for returning book with title ${title} back`
    },
    showAvailableBooks() {
        return this.books
        .filter(book => book.simpleLibrary)
        .map(book => `${book.title} by ${book.author}`)
    },
};

console.log(simpleLibrary.addBook("The Hobbit", "J.R.R Tolien"));
console.log(simpleLibrary.addBook("1984", "George orwell"));
console.log(simpleLibrary.addBook("The Great Controversy", "Elien G White"));

console.log(simpleLibrary.borrowBook("The Hobbit"));
const returnedBookResult = simpleLibrary.returnBook("The Hobbit");
console.log(returnedBookResult);

console.log(simpleLibrary.borrowBook("The Hobbit"));