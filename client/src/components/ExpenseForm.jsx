import { useState } from 'react';

const CATEGORIES = ['Food', 'Travel', 'Marketing', 'Utilities', 'Other'];

function ExpenseForm({ onAddExpense }) {

  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [date, setDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !amount || !date) {
      alert("Please fill all fields");
      return;
    }

    onAddExpense({
      name,
      amount: +amount,
      category,
      date
    });

    setName('');
    setAmount('');
    setCategory(CATEGORIES[0]);
    setDate('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="block text-sm font-semibold mb-1">Expense Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
          placeholder="Coffee"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
        />
      </div>

      <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">
        Add Expense
      </button>

    </form>
  );
}

export default ExpenseForm;