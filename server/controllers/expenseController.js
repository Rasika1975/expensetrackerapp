import Expense from "../models/Expense.js";

// Get all expenses
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Add expense
export const addExpense = async (req, res) => {
  try {

    const { name, amount, category, date } = req.body;

    if (!name || !amount || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newExpense = new Expense({
      name,
      amount,
      category,
      date
    });

    const savedExpense = await newExpense.save();

    res.status(201).json(savedExpense);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while adding expense" });
  }
};

// Delete expense
export const deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};