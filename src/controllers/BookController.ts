import { Request, Response } from "express";
import { Book, BookModel } from "../models/Book.js";

interface ResponseData {
    success: boolean;
    message: string;
    data?: Book[] | Book;
    error?: string;
}

const getBooks = async (req: Request, res: Response) => {
    try{
        const books = await BookModel.find();
        if(books.length === 0){
            return res.status(404).json({ success: false, message: 'No books found' } as ResponseData);
        }
        return res.status(200).json({ success: true, message: 'Books fetched successfully', data: books } as ResponseData);
    }catch(error : any){
        return res.status(500).json({ success: false, message: 'Error fetching books', error: error.message } as ResponseData);
    }
}

const addBook = async (req: Request, res: Response) => {
    const { name, author, publishedDate, genre, summary } = req.body;
    // Implementation for adding a new book
    try{
        const book = await BookModel.create({
            name,
            author,
            publishedDate,
            genre,
            summary
        });
        return res.status(201).json({ success: true, message: 'Book added successfully', data: book } as ResponseData);
    }catch(error : any){
        return res.status(500).json({ success: false, message: 'Error adding book', error: error.message } as ResponseData);
    }
};

const updateBook = async (req: Request, res: Response) => {
    const { id } = req.params;
    const { name, author, publishedDate, genre, summary } = req.body;
    // Implementation for updating a book by ID
    try{
        const book = await BookModel.findByIdAndUpdate(id, {
            name,
            author,
            publishedDate,
            genre,
            summary
        }, { new: true });
        if(!book){
            return res.status(404).json({ success: false, message: 'Book not found' } as ResponseData);
        }
        return res.status(200).json({ success: true, message: 'Book updated successfully', data: book } as ResponseData);
    }catch(error : any){
        return res.status(500).json({ success: false, message: 'Error updating book', error: error.message } as ResponseData);
    }
}

export { getBooks, addBook, updateBook };