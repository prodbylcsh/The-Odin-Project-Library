const myLibrary = [];
const libraryDiv = document.querySelector(".library");

function Book(name, author, pages) {
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(name, author, pages) {
    const book = new Book(name, author, pages);
    myLibrary.push(book);
}

addBookToLibrary("Harry Potter and the Sorcerer's Stone", "J.K.Rowling", 309);
addBookToLibrary("1984", "George Orwell", 328);
addBookToLibrary("Pride and Prejudice", "Jane Austen", 279);
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 218);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281);
addBookToLibrary("The Lord of the Rings", "J.R.R. Tolkien", 1178);

for (let i = 0; i < myLibrary.length; i++) {
    const book = myLibrary[i];

    const div = document.createElement("div");
    div.classList.add("book");

    const header = document.createElement("h1");
    header.textContent = book.name;
    div.appendChild(header);

    const details = document.createElement("div");
    details.classList.add("details");
    details.textContent = `${book.author}, ${book.pages}`;
    div.appendChild(details);

    libraryDiv.appendChild(div);
}