import { useState, useEffect } from "react";

function IssueBook() {
  const [books, setBooks] = useState([]);
  const [bookId, setBookId] = useState("");
  const [student, setStudent] = useState("");
  const [studentId, setStudentId] = useState(""); // NEW

  useEffect(() => {
    fetch("https://library-backend-rue5.onrender.com/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  const issueBook = () => {
    fetch("https://library-backend-rue5.onrender.com/issue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        book_id: bookId,
        student_name: student,
        student_id: studentId,
      }),
    })
      .then((res) => res.json())
      .then((data) => alert(data.message));
  };

  return (
    <div
      style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}
    >
      <select onChange={(e) => setBookId(e.target.value)}>
        <option>Select Book</option>
        {books.map((b) => (
          <option key={b.id} value={b.id}>
            {b.title} (Qty: {b.quantity})
          </option>
        ))}
      </select>

      <input
        placeholder='Student Name'
        onChange={(e) => setStudent(e.target.value)}
      />
      <input
        placeholder='Student ID'
        onChange={(e) => setStudentId(e.target.value)}
      />
      <button onClick={issueBook}>Issue</button>
    </div>
  );
}

export default IssueBook;
