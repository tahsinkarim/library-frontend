import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import IssueBook from "./components/IssueBook";
import IssuedList from "./components/IssuedList";

function App() {
  return (
    <>
      {/* HERO SECTION */}
      <div className='hero'>
        <div className='hero-content'>
          <h1>Library Management System</h1>
          <p>
            A modern web-based system to manage books, issue records, and
            library operations efficiently.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className='main'>
        <div className='grid-2'>
          <div className='card'>
            <AddBook />
          </div>

          <div className='card'>
            <h2>Issue Book</h2>
            <IssueBook />
          </div>
        </div>

        <div className='card'>
          <IssuedList />
        </div>

        <div className='card'>
          <BookList />
        </div>
      </div>

      {/* FOOTER */}
      <div className='footer'>© 2025 Library Management System</div>
    </>
  );
}

export default App;
