const myLibrary = [];
const libraryDiv = document.querySelector(".library");
const addBookBtn = document.querySelector(".add-book");

addBookBtn.addEventListener("click", showDialog);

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

function showDialog(e) {
    const dialog = createDialog();
    dialog.addEventListener("close", () => {
        dialog.remove();
    })

    const form = createForm();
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

    titleContainer.appendChild(titleLabel);
    titleContainer.appendChild(titleInput);
    authorContainer.appendChild(authorLabel);
    authorContainer.appendChild(authorInput);
    pagesContainer.appendChild(pagesLabel);
    pagesContainer.appendChild(pagesInput);
    readContainer.appendChild(readLabelYes);
    readContainer.appendChild(readInputYes);
    readContainer.appendChild(readLabelNo);
    readContainer.appendChild(readInputNo);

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