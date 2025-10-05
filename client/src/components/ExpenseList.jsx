import React from 'react';

function ExpenseList({ expenses, onDelete, onEdit }) {
  const formatINR = (n) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(Number(n || 0));
  
  if (expenses.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600 mb-3">📋</div>
        <h2 className="text-xl font-semibold text-slate-900 mb-1">Your Expenses</h2>
        <p className="text-slate-600">No expenses yet. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl">
      <div className="p-6 border-b border-slate-200 bg-white/70 backdrop-blur">
        <h2 className="text-lg font-semibold text-slate-900">Your Expenses ({expenses.length})</h2>
      </div>
      <div className="overflow-x-auto max-h-[70vh]">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-600">Date</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-600">Category</th>
              <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider text-slate-600">Note</th>
              <th className="px-6 py-4 text-right text-xs font-medium uppercase tracking-wider text-slate-600">Amount</th>
              <th className="px-6 py-4 text-right text-xs font-medium uppercase tracking-wider text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {expenses.map((expense, idx) => (
              <tr key={expense.id} className={idx % 2 === 0 ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/60 hover:bg-slate-100'}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{new Date(expense.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-200 px-3 py-1 text-xs font-medium">{expense.category}</span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-700">{expense.note || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-slate-900">{formatINR(expense.amount)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="inline-flex items-center gap-3">
                    <button 
                      onClick={() => onEdit(expense)}
                      className="inline-flex items-center rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-700 border border-slate-300 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => onDelete(expense.id)}
                      className="inline-flex items-center rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500"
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
