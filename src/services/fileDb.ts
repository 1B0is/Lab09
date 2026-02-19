import fs from "fs";
import path from "path";
import { Book } from "../model/Book";

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

function readDb(): DbShape {
  if (!fs.existsSync(dbPath)) {
    const dir = path.dirname(dbPath);

    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const initialData: DbShape = { books: [] };
    fs.writeFileSync(dbPath, JSON.stringify(initialData, null, 2), "utf-8");
    return initialData;
  }
  const fileText = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(fileText);
}

function writeDb(db: DbShape) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function readBooks(): Book[] {
  return readDb().books;
}

export function addBook(bookName: string): Book {
  if (!bookName || bookName.trim() === "") {
    throw new Error("bookName cannot be empty");
  }

  const db = readDb();
  const maxBookNo = db.books.length > 0 ? Math.max(...db.books.map((b) => b.bookNo)) : 0;

  const newBook: Book = {
    bookNo: maxBookNo + 1,
    bookName: bookName.trim(),
  };

  db.books.push(newBook);
  writeDb(db);
  return newBook;
}

export function deleteBook(bookNo: number): boolean {
  const db = readDb();
  const index = db.books.findIndex((b) => b.bookNo === bookNo);

  if (index === -1) return false;

  db.books.splice(index, 1);
  writeDb(db);
  return true;
}

export function searchBooks(keyword: string): Book[] {
  const db = readDb();
  const lowerKeyword = keyword.toLowerCase();
  return db.books.filter((b) => b.bookName.toLowerCase().includes(lowerKeyword));
}