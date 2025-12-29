import { useState } from "react";

function AddBook() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    category: "",
    quantity: "",
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("https://library-backend-rue5.onrender.com/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Book added successfully");
        window.location.reload();
      });
  };

  return (
    <div>
      <h2>Add a new Book</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}
      >
        <input
          name='title'
          placeholder='Title'
          onChange={handleChange}
          required
        />
        <input name='author' placeholder='Author' onChange={handleChange} />
        <input name='category' placeholder='Category' onChange={handleChange} />
        <input
          name='quantity'
          type='number'
          placeholder='Quantity'
          onChange={handleChange}
        />
        <button type='submit' style={{ marginTop: "10px" }}>
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;
