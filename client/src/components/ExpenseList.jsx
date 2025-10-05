import React from 'react';

function ExpenseList({ expenses, onDelete, onEdit }) {
  const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(n || 0));
  
  if (expenses.length === 0) {
    return (
      <div className="p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900 mb-2">📋 Your Expenses</h2>
        <p className="text-slate-600">No expenses yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl">
      <div className="p-4 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">📋 Your Expenses ({expenses.length})</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-600">Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-600">Category</th>
              <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-600">Note</th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-600">Amount</th>
              <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {expenses.map(expense => (
              <tr key={expense.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-700">{new Date(expense.date).toLocaleDateString()}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-200">{expense.category}</span>
                </td>
                <td className="px-4 py-3 text-sm text-slate-700">{expense.note || '-'}</td>
                <td className="px-4 py-3 whitespace-nowrap text-right font-medium text-slate-900">{formatINR(expense.amount)}</td>
                <td className="px-4 py-3 whitespace-nowrap text-right">
                  <div className="inline-flex items-center gap-2">
                    <button 
                      onClick={() => onEdit(expense)}
                      className="inline-flex items-center rounded-md bg-white px-3 py-1.5 text-sm font-medium text-slate-700 border border-slate-300 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDelete(expense.id)}
                      className="inline-flex items-center rounded-md bg-rose-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExpenseList;
