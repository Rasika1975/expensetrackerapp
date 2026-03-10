import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const CATEGORY_COLORS = {
  Food:      "#6366f1",
  Travel:    "#22c55e",
  Marketing: "#f59e0b",
  Utilities: "#ef4444",
  Other:     "#06b6d4",
};

const CATEGORY_ICONS = {
  Food:      "🍜",
  Travel:    "✈️",
  Marketing: "📈",
  Utilities: "⚡",
  Other:     "📦",
};

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const color = CATEGORY_COLORS[label] || "#6366f1";
  return (
    <div style={{
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: 10,
      padding: "10px 14px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    }}>
      <p style={{ fontSize: 12, color: "#64748b", marginBottom: 2 }}>
        {CATEGORY_ICONS[label] || ""} {label}
      </p>
      <p style={{ fontSize: 18, fontWeight: 700, color }}>
        ${payload[0].value.toFixed(2)}
      </p>
    </div>
  );
}

function ExpenseChart({ expenses = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const chartData = Object.entries(categoryTotals).map(([category, amount]) => ({
    category,
    amount: parseFloat(amount.toFixed(2)),
  }));

  const total = chartData.reduce((s, d) => s + d.amount, 0);
  const highest = chartData.reduce((a, b) => (a.amount > b.amount ? a : b), { category: "—", amount: 0 });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

      <div className="flex items-center justify-between mb-1">
        <h2 className="text-xl font-bold text-slate-800">Expense Analytics</h2>
        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full">
          {chartData.length} categories
        </span>
      </div>
      <p className="text-sm text-slate-400 mb-6">Spending breakdown by category</p>

      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 border border-dashed border-slate-200 rounded-xl gap-2">
          <span className="text-3xl">📊</span>
          <p className="text-slate-500 font-medium text-sm">No data to display</p>
          <p className="text-slate-400 text-xs">Add expenses to see your analytics</p>
        </div>
      ) : (
        <>
          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Total Spent</p>
              <p className="text-2xl font-extrabold text-slate-800">${total.toFixed(2)}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Top Category</p>
              <p className="text-lg font-extrabold text-slate-800">
                {CATEGORY_ICONS[highest.category]} {highest.category}
              </p>
              <p className="text-xs text-slate-400">${highest.amount.toFixed(2)}</p>
            </div>
          </div>

          {/* Bar Chart */}
          <div style={{ height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 4, right: 4, left: -10, bottom: 0 }}
                barCategoryGap="35%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="category"
                  tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${CATEGORY_ICONS[v] || ""} ${v}`}
                />
                <YAxis
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc", radius: 6 }} />
                <Bar
                  dataKey="amount"
                  radius={[8, 8, 0, 0]}
                  onMouseEnter={(_, i) => setActiveIndex(i)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={entry.category}
                      fill={CATEGORY_COLORS[entry.category] || "#6366f1"}
                      opacity={activeIndex === null || activeIndex === index ? 1 : 0.4}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-slate-100">
            {chartData.map((entry) => (
              <div key={entry.category} className="flex items-center gap-1.5">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full"
                  style={{ background: CATEGORY_COLORS[entry.category] || "#6366f1" }}
                />
                <span className="text-xs text-slate-500 font-medium">{entry.category}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ExpenseChart;