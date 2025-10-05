// server/server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Path to JSON file
const dataPath = path.join(__dirname, 'data', 'expenses.json');

// Helper function to read expenses from JSON file
function readExpenses() {
  try {
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist or is empty, return empty array
    return [];
  }
}

// Helper function to write expenses to JSON file
function writeExpenses(expenses) {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(expenses, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing to file:', error);
    return false;
  }
}

// Route 1: GET all expenses
app.get('/api/expenses', (req, res) => {
  const expenses = readExpenses();
  // Sort by date (newest first)
  expenses.sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json(expenses);
});

// Route 2: POST - Add a new expense
app.post('/api/expenses', (req, res) => {
  const { amount, date, note, category } = req.body;

  // Basic validation
  if (!amount || !date) {
    return res.status(400).json({ error: 'Amount and date are required' });
  }

  if (isNaN(amount) || amount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }

  const expenses = readExpenses();

  // Create new expense with unique ID
  const newExpense = {
    id: Date.now().toString(), // Simple ID using timestamp
    amount: parseFloat(amount),
    date: date,
    note: note || '',
    category: category || 'Other'
  };

  expenses.push(newExpense);

  if (writeExpenses(expenses)) {
    res.status(201).json(newExpense);
  } else {
    res.status(500).json({ error: 'Failed to save expense' });
  }
});

// Route 3: PUT - Update an expense
app.put('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const { amount, date, note, category } = req.body;

  // Basic validation
  if (!amount || !date) {
    return res.status(400).json({ error: 'Amount and date are required' });
  }

  if (isNaN(amount) || amount <= 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' });
  }

  const expenses = readExpenses();
  const index = expenses.findIndex(expense => expense.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Expense not found' });
  }

  // Update the expense
  expenses[index] = {
    id: id,
    amount: parseFloat(amount),
    date: date,
    note: note || '',
    category: category || 'Other'
  };

  if (writeExpenses(expenses)) {
    res.json(expenses[index]);
  } else {
    res.status(500).json({ error: 'Failed to update expense' });
  }
});

// Route 4: DELETE - Remove an expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  const expenses = readExpenses();
  const filteredExpenses = expenses.filter(expense => expense.id !== id);

  if (expenses.length === filteredExpenses.length) {
    return res.status(404).json({ error: 'Expense not found' });
  }

  if (writeExpenses(filteredExpenses)) {
    res.json({ message: 'Expense deleted successfully' });
  } else {
    res.status(500).json({ error: 'Failed to delete expense' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  
  // Create data folder if it doesn't exist
  const dataFolder = path.join(__dirname, 'data');
  if (!fs.existsSync(dataFolder)) {
    fs.mkdirSync(dataFolder);
  }
  
  // Create empty expenses.json if it doesn't exist
  if (!fs.existsSync(dataPath)) {
    fs.writeFileSync(dataPath, JSON.stringify([], null, 2));
  }
});