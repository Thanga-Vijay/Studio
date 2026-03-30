import { useEffect, useState } from 'react';
import ActiveBorrows from './components/ActiveBorrows';
import BookForm from './components/BookForm';
import BooksTable from './components/BooksTable';
import BorrowForm from './components/BorrowForm';
import { borrowBook, createBook, getActiveBorrows, getBooks, returnBook } from './services/api';

export default function App() {
  const [books, setBooks] = useState([]);
  const [records, setRecords] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingBook, setSavingBook] = useState(false);
  const [borrowing, setBorrowing] = useState(false);
  const [busyRecordId, setBusyRecordId] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const [booksData, activeRecords] = await Promise.all([getBooks(), getActiveBorrows()]);
      setBooks(booksData);
      setRecords(activeRecords);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateBook = async (payload) => {
    try {
      setSavingBook(true);
      setError('');
      await createBook(payload);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create book.');
    } finally {
      setSavingBook(false);
    }
  };

  const handleBorrowBook = async (payload) => {
    try {
      setBorrowing(true);
      setError('');
      await borrowBook(payload);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to borrow book.');
    } finally {
      setBorrowing(false);
    }
  };

  const handleReturnBook = async (recordId) => {
    try {
      setBusyRecordId(recordId);
      setError('');
      await returnBook(recordId);
      await loadData();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to return book.');
    } finally {
      setBusyRecordId(null);
    }
  };

  return (
    <main className="container">
      <header>
        <h1>Library Management</h1>
        <p>React + Spring Boot + PostgreSQL</p>
      </header>

      {error && <div className="alert">{error}</div>}
      {loading ? <div className="panel">Loading...</div> : <BooksTable books={books} />}

      <section className="grid-two">
        <BookForm onSubmit={handleCreateBook} busy={savingBook} />
        <BorrowForm books={books} onSubmit={handleBorrowBook} busy={borrowing} />
      </section>

      <ActiveBorrows records={records} onReturn={handleReturnBook} busyRecordId={busyRecordId} />
    </main>
  );
}
