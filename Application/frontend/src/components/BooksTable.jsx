export default function BooksTable({ books }) {
  return (
    <div className="panel">
      <h2>Books</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>ISBN</th>
            <th>Total</th>
            <th>Available</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="5">No books found.</td>
            </tr>
          ) : (
            books.map((book) => (
              <tr key={book.id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.isbn}</td>
                <td>{book.totalCopies}</td>
                <td>{book.availableCopies}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
