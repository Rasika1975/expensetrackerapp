import { useMemo } from "react";

function SummaryPanel({ expenses, totalExpenses }) {

  const categoryBreakdown = useMemo(() => {
    return expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});
  }, [expenses]);

  const topCategory = useMemo(() => {

    let max = 0;
    let category = "";

    for (const key in categoryBreakdown) {
      if (categoryBreakdown[key] > max) {
        max = categoryBreakdown[key];
        category = key;
      }
    }

    return { category, amount: max };

  }, [categoryBreakdown]);

  return (
    <div className="space-y-8">

      <div className="text-center pb-6 border-b border-slate-100">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-1">
          Total Expenses
        </h3>

        <p className="text-4xl font-extrabold text-slate-900">
          ${totalExpenses.toFixed(2)}
        </p>
      </div>

      {topCategory.category && (
        <div className="text-center bg-indigo-50 p-4 rounded-xl">

          <p className="text-sm text-indigo-500 font-semibold">
            Top Spending Category
          </p>

          <p className="text-lg font-bold text-indigo-700">
            {topCategory.category} - ${topCategory.amount.toFixed(2)}
          </p>

        </div>
      )}

      {Object.keys(categoryBreakdown).length > 0 && (
        <div>

          <h3 className="text-sm font-semibold text-slate-700 mb-4">
            Spending by Category
          </h3>

          <div className="space-y-3">

            {Object.entries(categoryBreakdown).map(([category, amount]) => (

              <div
                key={category}
                className="flex justify-between items-center text-sm"
              >

                <span className="text-slate-500 font-medium">
                  {category}
                </span>

                <span className="font-bold text-slate-800">
                  ${amount.toFixed(2)}
                </span>

              </div>

            ))}

          </div>

        </div>
      )}

    </div>
  );
}

export default SummaryPanel;