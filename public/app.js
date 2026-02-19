async function loadBooks() {
const res = await fetch("/books");
const books = await res.json();
const el = document.getElementById("book-list");
el.innerHTML = books.map(b => `<div>${b.bookNo}.
${b.bookName}</div>`).join("");
}

async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();

  const el = document.getElementById("book-list");

  el.innerHTML = books
    .map(
      (b) => `
        <div style="margin-bottom:8px;">
          ${b.bookNo}. ${b.bookName}
          <form action="/books/delete/${b.bookNo}" method="POST" style="display:inline;">
            <button type="submit">Delete</button>
          </form>
        </div>
      `
    )
    .join("");
}

function renderBooks(books) {
  const el = document.getElementById("book-list");

  el.innerHTML = books
    .map(
      (b) => `
        <div>
          ${b.bookNo}. ${b.bookName}
          <form action="/books/delete/${b.bookNo}" method="POST" style="display:inline;">
            <button type="submit">Delete</button>
          </form>
        </div>
      `
    )
    .join("");
}

async function loadBooks() {
  const res = await fetch("/books");
  const books = await res.json();
  renderBooks(books);
}

async function searchBooks() {
  const keyword = document.getElementById("searchInput").value.trim();

  if (!keyword) {
    alert("Enter search keyword");
    return;
  }

  const res = await fetch(`/books/search?q=${encodeURIComponent(keyword)}`);
  const books = await res.json();

  renderBooks(books);
}

window.addEventListener("DOMContentLoaded", loadBooks);


