import { useMemo, useState } from 'react';

export default function BorrowForm({ books, onSubmit, busy }) {
  const [form, setForm] = useState({
    bookId: '',
    borrowerName: '',
    borrowerEmail: '',
    dueDate: ''
  });

  const availableBooks = useMemo(() => books.filter((book) => book.availableCopies > 0), [books]);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    await onSubmit({
      ...form,
      bookId: Number(form.bookId)
    });
    setForm({ bookId: '', borrowerName: '', borrowerEmail: '', dueDate: '' });
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2>Borrow Book</h2>
      <select name="bookId" value={form.bookId} onChange={updateField} required>
        <option value="">Select Book</option>
        {availableBooks.map((book) => (
          <option key={book.id} value={book.id}>
            {book.title} ({book.availableCopies} available)
          </option>
        ))}
      </select>
      <input name="borrowerName" value={form.borrowerName} onChange={updateField} placeholder="Borrower Name" required />
      <input
        name="borrowerEmail"
        value={form.borrowerEmail}
        onChange={updateField}
        type="email"
        placeholder="Borrower Email"
        required
      />
      <input name="dueDate" value={form.dueDate} onChange={updateField} type="date" required />
      <button type="submit" disabled={busy || availableBooks.length === 0}>
        {busy ? 'Processing...' : 'Borrow'}
      </button>
    </form>
  );
}
