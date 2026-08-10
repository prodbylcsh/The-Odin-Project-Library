class Library {
    books = [];

    addBook(book) {
        this.books.push(book);
    }

    removeBook(id) {
        const index = this.books.findIndex((book) => book.id === id);

        if (index !== -1) {
            this.books.splice(index, 1);
        }
    }

    getBook(id) {
        return this.books.find((book) => book.id === id);
    }
}

class Book {
    constructor(name, author, pages, read) {
        this.name = name;
        this.author = author;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }

    toggleReadStatus() {
        this.read = this.read === "yes" ? "no" : "yes";
    }
}

const library = new Library();
const libraryDiv = document.querySelector(".library");
const addBookBtn = document.querySelector(".add-book");

const ERROR_MESSAGES = {
    title: "Please enter a book title.",
    author: "Please enter an author.",
    pages: "Please enter number of pages.",
    read: "Please select an option.",
};

addBookBtn.addEventListener("click", showDialog);


function addBookToLibrary(name, author, pages, read) {
    const book = new Book(name, author, pages, read);
    library.addBook(book);
}

addBookToLibrary("Harry Potter and the Sorcerer's Stone", "J.K.Rowling", 309, "yes");
addBookToLibrary("1984", "George Orwell", 328, "no");
addBookToLibrary("Pride and Prejudice", "Jane Austen", 279, "no");
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 218, "yes");
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, "no");
addBookToLibrary("The Lord of the Rings", "J.R.R. Tolkien", 1178, "yes");

for (let i = 0; i < library.books.length; i++) {
    const book = library.books[i];

    const bookCard = createBookCard(book);

    libraryDiv.appendChild(bookCard);
}

function createBookCard(book) {
    const div = document.createElement("div");
    div.classList.add("book");
    div.dataset.id = book.id;

    const header = document.createElement("h1");
    header.textContent = book.name;
    div.appendChild(header);

    const details = document.createElement("div");
    details.classList.add("details");
    details.textContent = `${book.author}, ${book.pages}`;
    div.appendChild(details);

    const indicator = document.createElement("button");
    indicator.classList.add("read-indicator");
    indicator.setAttribute("type", "button");

    if (book.read === "yes") {
        indicator.classList.add("read");
    }

    indicator.addEventListener("click", toggleRead);
    div.appendChild(indicator);

    const deleteBookBtn = document.createElement("button");
    deleteBookBtn.classList.add("delete-book");
    deleteBookBtn.setAttribute("aria-label", "Remove book");
    const icon = document.createElement("i");
    icon.classList.add("fa-solid");
    icon.classList.add("fa-trash");
    deleteBookBtn.appendChild(icon);

    deleteBookBtn.addEventListener("click", removeBook);

    div.appendChild(deleteBookBtn);

    return div;
}

function showDialog(e) {
    const dialog = createDialog();
    dialog.addEventListener("close", () => {
        dialog.remove();
    })

    const form = createForm();
    form.setAttribute("novalidate", "");
    form.addEventListener("focusout", handleFieldValidation);
    form.addEventListener("submit", function (event) {
        const requiredFields = form.querySelectorAll("[required]");
        let isValid = true;

        requiredFields.forEach((field) => {
            if (!field.validity.valid) {
                isValid = false;
            }
            handleFieldValidation({ target: field });
        });

        if (!isValid) {
            event.preventDefault();
        } else {
            event.preventDefault();

            const formData = new FormData(this);
            addBookToLibrary(
                formData.get("title"),
                formData.get("author"),
                formData.get("pages"),
                formData.get("read"),
            );

            const newBook = library.books.at(-1);
            const bookCard = createBookCard(newBook);
            libraryDiv.appendChild(bookCard);

            dialog.remove();
        }
    });

    const submit = createSubmitBtn();
    const bookInfoFieldset = document.createElement("fieldset");
    bookInfoFieldset.classList.add("book-info-fields");

    const readFieldset = document.createElement("fieldset");
    readFieldset.classList.add("read-fields");

    const bookInfoLegend = document.createElement("legend");
    bookInfoLegend.textContent = "Book info";
    bookInfoFieldset.appendChild(bookInfoLegend);

    const readLegend = document.createElement("legend");
    readLegend.textContent = "Have you read the book?";
    readFieldset.appendChild(readLegend);

    const titleContainer = document.createElement("div");
    const authorContainer = document.createElement("div");
    const pagesContainer = document.createElement("div");
    const readContainer = document.createElement("div");
    const yesContainer = document.createElement("div");
    const noContainer = document.createElement("div");

    readContainer.classList.add("radio-group");
    const readError = document.createElement("span");
    readError.classList.add("error-message");

    const TITLE_ID = "title";
    const AUTHOR_ID = "author";
    const PAGES_ID = "pages";
    const READ_ID_YES = "read-yes";
    const READ_ID_NO = "read-no";

    const titleLabel = createLabel(TITLE_ID);
    const authorLabel = createLabel(AUTHOR_ID);
    const pagesLabel = createLabel(PAGES_ID);
    const readLabelYes = createLabel(READ_ID_YES);
    readLabelYes.textContent = "Yes";
    const readLabelNo = createLabel(READ_ID_NO);
    readLabelNo.textContent = "No";

    const titleInput = createInput("text", TITLE_ID, "Harry Potter");

    const authorInput = createInput("text", AUTHOR_ID, "J.K.Rowling");

    const pagesInput = createInput("number", PAGES_ID, "301");
    Object.assign(pagesInput, {
        min: "1",
        step: "1",
    });

    const readInputYes = createInput("radio", READ_ID_YES);
    Object.assign(readInputYes, {
        value: "yes",
        name: "read",
    });

    const readInputNo = createInput("radio", READ_ID_NO);
    Object.assign(readInputNo, {
        value: "no",
        name: "read",
    });

    const titleError = document.createElement("span");
    titleError.classList.add("error-message");

    const authorError = document.createElement("span");
    authorError.classList.add("error-message");

    const pagesError = document.createElement("span");
    pagesError.classList.add("error-message");

    titleContainer.appendChild(titleLabel);
    titleContainer.appendChild(titleInput);
    titleContainer.appendChild(titleError);

    authorContainer.appendChild(authorLabel);
    authorContainer.appendChild(authorInput);
    authorContainer.appendChild(authorError);

    pagesContainer.appendChild(pagesLabel);
    pagesContainer.appendChild(pagesInput);
    pagesContainer.appendChild(pagesError);

    yesContainer.appendChild(readLabelYes);
    yesContainer.appendChild(readInputYes);
    noContainer.appendChild(readLabelNo);
    noContainer.appendChild(readInputNo);

    readContainer.appendChild(yesContainer);
    readContainer.appendChild(noContainer);
    readContainer.appendChild(readError);

    bookInfoFieldset.appendChild(titleContainer);
    bookInfoFieldset.appendChild(authorContainer);
    bookInfoFieldset.appendChild(pagesContainer);

    readFieldset.appendChild(readContainer);

    form.appendChild(bookInfoFieldset);
    form.appendChild(readFieldset);
    form.appendChild(submit);

    dialog.appendChild(form);

    document.body.appendChild(dialog);
    dialog.showModal();
}

function createDialog() {
    const dialog = document.createElement("dialog");
    dialog.setAttribute("closedby", "any");

    return dialog;
}

function createForm() {
    const form = document.createElement("form");
    form.setAttribute("method", "dialog");
    form.classList.add("book-form");
    form.id = "book-form";

    return form;
}

function createLabel(id) {
    const label = document.createElement("label");
    label.setAttribute("for", id);

    const content = id.charAt(0).toUpperCase() + id.slice(1);
    label.textContent = `${content}* :`;

    return label;
}

function createInput(type, id, placeholder = null) {
    const input = document.createElement("input");
    Object.assign(input, {
        type,
        id,
        name: id,
        required: true,
    });

    if (placeholder) {
        Object.assign(input, {
            placeholder,
        })
    }

    return input;
}

function createSubmitBtn() {
    const button = document.createElement("button");
    Object.assign(button, {
        type: "submit",
    });
    button.textContent = "Add New Book";

    return button;
}

function handleFieldValidation(event) {
    const field = event.target;

    if (!field.hasAttribute("required")) {
        return;
    }

    const container = field.type === "radio"
        ? field.closest(".radio-group")
        : field.closest("div");
    const errorSpan = container?.querySelector(".error-message");

    if (!errorSpan) {
        return;
    }

    if (!field.validity.valid) {
        errorSpan.textContent = ERROR_MESSAGES[field.name] ?? ERROR_MESSAGES[field.id];
        errorSpan.style.display = "inline-block";
        field.classList.add("input-error");
    } else {
        errorSpan.textContent = "";
        errorSpan.style.display = "none";
        field.classList.remove("input-error");
    }
}

function removeBook(event) {
    const bookCard = event.target.closest(".book");
    const bookId = bookCard.getAttribute("data-id");
    library.removeBook(bookId);

    bookCard.remove();
}

function toggleRead(event) {
    const button = event.currentTarget;
    const bookCard = button.closest(".book");
    const bookId = bookCard.getAttribute("data-id");
    const book = library.getBook(bookId);
    book.toggleReadStatus();

    button.classList.toggle("read", book.read === "yes");
}