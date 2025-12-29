import { useEffect, useState } from "react";

function IssuedList() {
  const [issued, setIssued] = useState([]);

  const fetchIssued = () => {
    fetch("https://library-backend-rue5.onrender.com/issued")
      .then((res) => res.json())
      .then((data) => setIssued(data));
  };

  useEffect(() => {
    fetchIssued();
  }, []);

  const returnBook = (id) => {
    fetch(`https://library-backend-rue5.onrender.com/return/${id}`, {
      method: "PUT",
    }).then(() => fetchIssued());
  };

  return (
    <div>
      <h2>Issued Books</h2>

      <table border='1' cellPadding='10'>
        <thead>
          <tr>
            <th>Book</th>
            <th>Student Name</th>
            <th>Student ID</th>
            <th>Issue Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {issued.map((i) => (
            <tr key={i.id}>
              <td>{i.title}</td>
              <td>{i.student_name}</td>
              <td>{i.student_id}</td>
              <td>{i.issue_date}</td>
              <td>{i.status}</td>
              <td>
                {i.status === "issued" && (
                  <button onClick={() => returnBook(i.id)}>Return</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IssuedList;
