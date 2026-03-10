import { useState, useMemo, useEffect } from "react";
import axios from "axios";

import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import SummaryPanel from "./SummaryPanel.jsx";
import CurrencyConverter from "./components/CurrencyConverter.jsx";
import ExpenseChart from "./components/ExpenseChart";

const BASE_URL = "https://expensetrackerapp-n3mw.onrender.com";

function App() {

  const [expenses, setExpenses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");

  // Fetch expenses from backend
  useEffect(() => {

    const fetchExpenses = async () => {
      try {

        const res = await axios.get(`${BASE_URL}/api/expenses`);

        setExpenses(res.data);

      } catch (error) {

        console.error("Error fetching expenses:", error);

      }
    };

    fetchExpenses();

  }, []);

  // Calculate total expenses
  const totalExpenses = useMemo(() => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }, [expenses]);

  // Filter expenses
  const filteredExpenses = useMemo(() => {

    return expenses.filter((expense) => {

      const matchesSearch = expense.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        filterCategory === "All" || expense.category === filterCategory;

      return matchesSearch && matchesCategory;

    });

  }, [expenses, searchTerm, filterCategory]);

  // Add expense
  const addExpense = async (expense) => {

    try {

      const res = await axios.post(
        `${BASE_URL}/api/expenses`,
        expense
      );

      setExpenses((prevExpenses) => [...prevExpenses, res.data]);

    } catch (error) {

      console.error("Error adding expense:", error);

    }

  };

  // Delete expense
  const deleteExpense = async (id) => {

    try {

      await axios.delete(`${BASE_URL}/api/expenses/${id}`);

      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense._id !== id)
      );

    } catch (error) {

      console.error("Error deleting expense:", error);

    }

  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">

        <header className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Smart Expense Dashboard
          </h1>
          <p className="mt-2 text-lg text-slate-500">
            Track and analyze your expenses intelligently.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Left column */}
          <div className="lg:col-span-1 space-y-6">

            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-xl font-bold text-slate-800 mb-6">
                Add Expense
              </h2>

              <ExpenseForm onAddExpense={addExpense} />

            </section>

            <ExpenseChart expenses={expenses} />

          </div>

          {/* Right column */}
          <div className="lg:col-span-1 space-y-6">

            <CurrencyConverter totalExpenses={totalExpenses} />
            <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <SummaryPanel
                expenses={expenses}
                totalExpenses={totalExpenses}
              />
            </section>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

              <h2 className="text-xl font-bold text-slate-800 mb-4">
                Transaction History
              </h2>

              {/* Search + Filter */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">

                <input
                  type="text"
                  placeholder="🔎 Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-lg w-full"
                />

                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-2 border border-slate-200 rounded-lg"
                >
                  <option value="All">All</option>
                  <option value="Food">Food</option>
                  <option value="Travel">Travel</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Other">Other</option>
                </select>

              </div>

              <ExpenseList
                expenses={filteredExpenses}
                onDeleteExpense={deleteExpense}
              />

            </div>

          </div>

        </main>

        <footer className="text-center mt-12 text-slate-500">

          <p>
            © {new Date().getFullYear()} Smart Expense Tracker
          </p>

        </footer>

      </div>
    </div>
  );
}

export default App;
