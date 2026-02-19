import { Request, Response } from "express";
import { addBook, readBooks, deleteBook, searchBooks } from "../services/fileDb";

export const getAllBooks = (req: Request, res: Response) => {
  const books = readBooks();
  return res.json(books);
};

export function Home (req: Request, res: Response) {
  res.render("index");
};



export const addBookHandler = (req: Request, res: Response) => {
  try {
    const bookName = (req.body.bookName || "").trim();

    if (!bookName) {
      return res.status(400).send("bookName is required");
    }

    addBook(bookName);
    return res.redirect("/");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
};

export const deleteBookHandler = (req: Request, res: Response) => {
  try {
    const bookNo = Number(req.params.bookNo);

    if (isNaN(bookNo)) {
      return res.status(400).send("Invalid bookNo");
    }

    const deleted = deleteBook(bookNo);

    if (!deleted) {
      return res.status(404).send("Book not found");
    }

    return res.redirect("/");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
};

export const searchBooksHandler = (req: Request, res: Response) => {
  try {
    const keyword = (req.query.q as string || "").trim();

    if (!keyword) {
      return res.status(400).send("Search keyword is required");
    }

    const results = searchBooks(keyword);
    return res.json(results);
  } catch (err) {
    console.error(err);
    return res.status(500).send("Server error");
  }
};