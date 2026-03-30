export default function ActiveBorrows({ records, onReturn, busyRecordId }) {
  return (
    <div className="panel">
      <h2>Active Borrow Records</h2>
      <table>
        <thead>
          <tr>
            <th>Book</th>
            <th>Borrower</th>
            <th>Email</th>
            <th>Borrow Date</th>
            <th>Due Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {records.length === 0 ? (
            <tr>
              <td colSpan="6">No active records.</td>
            </tr>
          ) : (
            records.map((record) => (
              <tr key={record.id}>
                <td>{record.book.title}</td>
                <td>{record.borrowerName}</td>
                <td>{record.borrowerEmail}</td>
                <td>{record.borrowDate}</td>
                <td>{record.dueDate}</td>
                <td>
                  <button disabled={busyRecordId === record.id} onClick={() => onReturn(record.id)}>
                    {busyRecordId === record.id ? 'Returning...' : 'Return'}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
