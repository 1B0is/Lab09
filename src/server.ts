import express, { Request, Response } from "express";
import path from "path";
import { readBooks } from "./services/fileDb";
import { getAllBooks, addBookHandler, deleteBookHandler, searchBooksHandler , Home } from "./controllers/bookControllers";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src/views"));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", Home);

app.get("/books", getAllBooks);
app.post("/books/add", addBookHandler);
app.post("/books/delete/:bookNo", deleteBookHandler);
app.get("/books/search", searchBooksHandler);

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});