"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
}

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("/api/books");
    setBooks(res.data.data);
  };

  const addBooks = async () => {
    const res = await axios.post("/api/books", {
      title,
      author,
      description,
    });
    fetchBooks();
    setTitle("");
    setAuthor("");
    setDescription("");
  };

  const updateBook = async (
    id: string,
    newTitle: string | null,
    newAuthor: string | null,
    newDescription: string | null,
  ) => {
    const res = await axios.put(`/api/books/${id}`, {
      title: newTitle,
      author: newAuthor,
      description: newDescription,
    });
    fetchBooks();
  };

  const deleteBook = async (id: string) => {
    const res = await axios.delete(`/api/books/${id}`);
    fetchBooks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-4xl font-bold text-center mb-8">Book Collection</h1>
      <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto mb-8">
        <input
          className="w-full p-2 mb-2 border-gray-300 rounded"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full p-2 mb-2 border-gray-300 rounded"
          placeholder="Enter Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          className="w-full p-2 mb-2 border-gray-300 rounded"
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          className="w-full bg-blue-500 text-white p-2 rounded"
          onClick={addBooks}
        >
          Add
        </button>
      </div>
      <div className="grid grid-cols-1 gap-6">
        {books.map((book) => (
          <div className="bg-white p-6 rounded-lg shadow-md " key={book._id}>
            <h2 className="text-2xl font-bold">{book.title}</h2>
            <p className="text-gray-700 mb-2">{book.author}</p>
            <p className="mt-4 flex space-x-2">{book.description}</p>
            <div>
              <button
                className="bg-red-500 text-white p-2 rounded"
                onClick={() => deleteBook(book._id)}
              >
                Delete
              </button>
              <button
                className="bg-yellow-500 text-white p-2 rounded ml-2"
                onClick={() =>
                  updateBook(
                    book._id,
                    prompt("New title:", book.title),
                    prompt("New author:", book.author),
                    prompt("New description:", book.description),
                  )
                }
              >
                Update
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
