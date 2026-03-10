function ExpenseCard({ expense, onDeleteExpense }) {

  const { _id, name, amount, category, date } = expense;

  const formattedDate = new Date(date).toLocaleDateString();

  return (
    <div className="flex justify-between items-center p-4 border rounded-lg">

      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-gray-500">{category}</p>
        <p className="text-xs text-gray-400">{formattedDate}</p>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-bold">${amount}</span>

        <button
          onClick={() => onDeleteExpense(_id)}
          className="text-red-500"
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default ExpenseCard;