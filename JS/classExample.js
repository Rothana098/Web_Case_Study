class Calculator {
    add(a , b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }
}

const calculatorObject = new Calculator();
const additionResult = calculatorObject.add(5, 3);
console.log(additionResult);
const subtractionValue = calculatorObject.subtract(6, 2);
console.log(subtractionValue);
console.log(calculatorObject);

class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
        this.available = true;
    }

    borrow () {
        if (this.available) {
            this.available = false;
            return `Your have borrowed a book of title: ${this.title}`;
        }
    }

    returnBook () {
        this.available = true;
        return `Thanks for returning ${this.title}`;
    }
}

const book1 = new Book("The Great Controversy", "Ellien G White");
console.log(book1.borrow());
console.log(book1.returnBook());

class Ebook extends Book {
    constructor(title, author, filesize) {
        super(title, author);
        this.filesize = filesize + "MB";
    }
    download() {
        return `Downloading ${this.title} (${this.filesize})...`;
    }
}
const eBook = new Ebook("JavaScript Guide", "MDN", 15);
console.log(eBook.borrow());
console.log(eBook.returnBook());
console.log(eBook.download());