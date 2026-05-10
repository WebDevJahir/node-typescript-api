import mongoose, { Schema } from "mongoose";

interface Book {
    name: string;
    author: string;
    publishedDate: Date;
    genre: string;
    summary: string;
}

const bookSchema = new Schema<Book>({
    name: { type: String, required: true },
    author: { type: String, required: true },
    publishedDate: { type: Date, required: true },
    genre: { type: String, required: true },
    summary: { type: String, required: true }
});

const BookModel = mongoose.model<Book>('Book', bookSchema);

export { BookModel };
export type { Book };