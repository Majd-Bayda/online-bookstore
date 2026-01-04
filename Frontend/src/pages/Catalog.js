import React, { useEffect, useState } from "react";
import { getBooks } from "../api";
import { Link } from "react-router-dom";

function Catalog() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Book Catalog</h2>
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>
              {book.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Catalog;
