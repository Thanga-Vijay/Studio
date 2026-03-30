import { useState } from 'react';

const emptyForm = {
  title: '',
  author: '',
  isbn: '',
  totalCopies: 1
};

export default function BookForm({ onSubmit, busy }) {
  const [form, setForm] = useState(emptyForm);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'totalCopies' ? Number(value) : value
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form className="panel form-grid" onSubmit={submit}>
      <h2>Add New Book</h2>
      <input name="title" value={form.title} onChange={updateField} placeholder="Title" required />
      <input name="author" value={form.author} onChange={updateField} placeholder="Author" required />
      <input name="isbn" value={form.isbn} onChange={updateField} placeholder="ISBN" required />
      <input
        name="totalCopies"
        value={form.totalCopies}
        onChange={updateField}
        type="number"
        min="1"
        required
      />
      <button type="submit" disabled={busy}>{busy ? 'Saving...' : 'Add Book'}</button>
    </form>
  );
}
