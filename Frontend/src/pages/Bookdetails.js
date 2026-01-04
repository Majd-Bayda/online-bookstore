import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBook } from "../api";

function Bookdetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBook(id).then(setBook);
  }, [id]);

  if (!book) return <p>Loading...</p>;

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Author: {book.author}</p>
      <p>Price: ${book.price}</p>
    </div>
  );
}

export default Bookdetails;
