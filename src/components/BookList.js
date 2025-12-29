import { useEffect, useState } from "react";

function BookList() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [editBook, setEditBook] = useState(null);

  const fetchBooks = () => {
    fetch("https://library-backend-rue5.onrender.com/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const deleteBook = (id) => {
    fetch(`https://library-backend-rue5.onrender.com/books/${id}`, {
      method: "DELETE",
    }).then(() => fetchBooks());
  };

  const searchBooks = () => {
    fetch(`https://library-backend-rue5.onrender.com/books/search/${search}`)
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  const updateBook = () => {
    fetch(`https://library-backend-rue5.onrender.com/books/${editBook.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editBook),
    }).then(() => {
      setEditBook(null);
      fetchBooks();
    });
  };

  return (
    <div>
      <h2>Book List</h2>

      {/* SEARCH */}
      <input
        placeholder='Search by title'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={searchBooks}>Search</button>
      <button onClick={fetchBooks}>Reset</button>

      <br />
      <br />

      {/* EDIT FORM */}
      {editBook && (
        <div>
          <h3>Edit Book</h3>
          <input
            value={editBook.title}
            onChange={(e) =>
              setEditBook({ ...editBook, title: e.target.value })
            }
          />
          <input
            value={editBook.author}
            onChange={(e) =>
              setEditBook({ ...editBook, author: e.target.value })
            }
          />
          <input
            value={editBook.category}
            onChange={(e) =>
              setEditBook({ ...editBook, category: e.target.value })
            }
          />
          <input
            type='number'
            value={editBook.quantity}
            onChange={(e) =>
              setEditBook({ ...editBook, quantity: e.target.value })
            }
          />
          <button onClick={updateBook}>Update</button>
        </div>
      )}

      <br />

      {/* TABLE */}
      <table border='1' cellPadding='10'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b.id}>
              <td>{b.id}</td>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.category}</td>
              <td>{b.quantity}</td>
              <td>
                <button onClick={() => setEditBook(b)}>Edit</button>
                <button onClick={() => deleteBook(b.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookList;
