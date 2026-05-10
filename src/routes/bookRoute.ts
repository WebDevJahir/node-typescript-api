import { Request, Response, Router } from "express";
import { getBooks, addBook } from "../controllers/BookController.js";

const bookRouter = Router();

bookRouter.get('/get-books', getBooks);
bookRouter.post('/add-book', addBook);


export default bookRouter;