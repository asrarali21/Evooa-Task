// client/src/App.js
import React, { useState, useEffect } from 'react';
import AddExpense from './components/AddExpense.jsx';
import ExpenseList from './components/ExpenseList.jsx';
import EditExpense from './components/EditExpense.jsx';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  // Restore filter from localStorage
  useEffect(() => {
    const savedCategory = localStorage.getItem('filterCategory');
    const savedSearch = localStorage.getItem('search');
    const savedStart = localStorage.getItem('startDate');
    const savedEnd = localStorage.getItem('endDate');
    if (savedCategory) setFilterCategory(savedCategory);
    if (savedSearch) setSearch(savedSearch);
    if (savedStart) setStartDate(savedStart);
    if (savedEnd) setEndDate(savedEnd);
  }, []);

  // Persist filters to localStorage
  useEffect(() => {
    localStorage.setItem('filterCategory', filterCategory);
  }, [filterCategory]);
  useEffect(() => {
    localStorage.setItem('search', search);
  }, [search]);
  useEffect(() => {
    localStorage.setItem('startDate', startDate);
  }, [startDate]);
  useEffect(() => {
    localStorage.setItem('endDate', endDate);
  }, [endDate]);

  // Fetch all expenses when app loads
  useEffect(() => {
    fetchExpenses();
  }, []);

  // Function to get expenses from backend
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const response = await fetch('/api/expenses');
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setErrorMsg('Failed to load expenses. Please ensure the server is running on http://localhost:5000');
    } finally {
      setLoading(false);
    }
  };

  // Function to add a new expense
  const addExpense = async (newExpense) => {
    try {
      const response = await fetch('/api/expenses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newExpense)
      });

      if (response.ok) {
        const data = await response.json();
        setExpenses(prev => [data, ...prev]);
        alert('Expense added successfully!');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to add expense');
      }
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Failed to add expense');
    }
  };

  // Function to delete an expense
  const deleteExpense = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setExpenses(prev => prev.filter(expense => expense.id !== id));
        alert('Expense deleted successfully!');
      } else {
        alert('Failed to delete expense');
      }
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Failed to delete expense');
    }
  };

  // Function to update an expense
  const updateExpense = async (id, updatedExpense) => {
    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedExpense)
      });

      if (response.ok) {
        const data = await response.json();
        setExpenses(prev => prev.map(expense => (
          expense.id === id ? data : expense
        )));
        setEditingExpense(null);
        alert('Expense updated successfully!');
      } else {
        const error = await response.json();
        alert(error.error || 'Failed to update expense');
      }
    } catch (error) {
      console.error('Error updating expense:', error);
      alert('Failed to update expense');
    }
  };

  // Get unique categories for filter
  const categories = ['All', ...new Set(expenses.map(expense => expense.category))];

  // Filter expenses by category + search + date range
  const filteredExpenses = expenses.filter(expense => {
    const matchCategory = filterCategory === 'All' || expense.category === filterCategory;
    const matchSearch = !search || (expense.note || '').toLowerCase().includes(search.toLowerCase());
    const d = new Date(expense.date);
    const afterStart = !startDate || d >= new Date(startDate);
    const beforeEnd = !endDate || d <= new Date(endDate);
    return matchCategory && matchSearch && afterStart && beforeEnd;
  });

  // INR currency formatter
  const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n || 0);

  // Calculate total with robust coercion to numbers
  const total = filteredExpenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

  const clearFilters = () => {
    setFilterCategory('All');
    setSearch('');
    setStartDate('');
    setEndDate('');
  };

  const exportCSV = () => {
    const headers = ['Date', 'Category', 'Note', 'Amount'];
    const rows = filteredExpenses.map(e => [
      new Date(e.date).toISOString().slice(0, 10),
      e.category,
      (e.note || '').replaceAll('"', '""'),
      Number(e.amount || 0).toFixed(2),
    ]);
    const csv = [headers, ...rows].map(r => r.map(v => /[",\n]/.test(String(v)) ? '"' + String(v) + '"' : v).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expenses.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50">
      <header className="bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/50 border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">💰 Personal Expense Tracker</h1>
          <p className="mt-2 text-sm text-slate-600">Track expenses, filter insights, and export your data with ease.</p>
        </div>
      </header>

      {errorMsg && (
        <div className="max-w-6xl mx-auto px-6 pt-6">
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-rose-800 flex items-start justify-between gap-6">
            <div className="text-sm">{errorMsg}</div>
            <button onClick={() => setErrorMsg('')} className="text-rose-700 hover:text-rose-900 text-sm">Dismiss</button>
          </div>
        </div>
      )}

      <main className="max-w-6xl mx-auto px-6 py-12 grid gap-10 lg:grid-cols-3">
        <section className="lg:col-span-1">
          <div className="bg-white/85 backdrop-blur rounded-3xl shadow-sm ring-1 ring-slate-200 p-8">
            {editingExpense ? (
              <EditExpense 
                expense={editingExpense}
                onUpdate={updateExpense}
                onCancel={() => setEditingExpense(null)}
              />
            ) : (
              <AddExpense onAdd={addExpense} />
            )}
          </div>
          <div className="mt-8 rounded-3xl p-6 bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm/5 text-white/90">Total Spent</p>
                <h2 className="text-4xl font-semibold">{formatINR(total)}</h2>
              </div>
              <div className="h-14 w-14 rounded-2xl bg-white/15 flex items-center justify-center">
                <span className="text-white text-2xl">₹</span>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-2 space-y-6">
          {/* Filters Card */}
          <div className="bg-white/85 backdrop-blur rounded-3xl shadow-sm ring-1 ring-slate-200 p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-slate-700 shrink-0">Category</label>
                <select 
                  value={filterCategory} 
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search note"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
              <button onClick={clearFilters} className="w-full inline-flex items-center justify-center rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-700 border border-slate-300 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500">Clear</button>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-600">{filteredExpenses.length} of {expenses.length} shown</div>
              <button onClick={exportCSV} className="inline-flex items-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500">Export CSV</button>
            </div>
          </div>

          {/* Table Card */}
          <div className="bg-white/85 backdrop-blur rounded-3xl shadow-sm ring-1 ring-slate-200 min-h-[240px]">
            {loading ? (
              <div className="p-8 animate-pulse">
                <div className="h-5 w-56 bg-slate-200 rounded mb-6" />
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 rounded" />
                  <div className="h-4 bg-slate-200 rounded" />
                  <div className="h-4 bg-slate-200 rounded" />
                </div>
              </div>
            ) : (
              <ExpenseList 
                expenses={filteredExpenses}
                onDelete={deleteExpense}
                onEdit={setEditingExpense}
              />
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
