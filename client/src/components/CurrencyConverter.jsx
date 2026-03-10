import { useState, useEffect } from 'react';

const CURRENCIES = ['EUR', 'INR', 'GBP', 'JPY'];
const API_URL = 'https://api.frankfurter.app/latest';

function CurrencyConverter({ totalExpenses }) {
  const [selectedCurrency, setSelectedCurrency] = useState(CURRENCIES[0]);
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (totalExpenses <= 0) {
      setConvertedAmount(0);
      return;
    }

    const fetchConversion = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_URL}?amount=${totalExpenses}&from=USD&to=${selectedCurrency}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setConvertedAmount(data.rates[selectedCurrency]);
      } catch (err) {
        setError('Failed to fetch exchange rate. Please try again.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchConversion();
  }, [totalExpenses, selectedCurrency]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <label htmlFor="currency" className="text-sm font-semibold text-slate-600 whitespace-nowrap">Convert to:</label>
        <select
          id="currency"
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
          className="block w-24 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none cursor-pointer"
        >
          {CURRENCIES.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
        </select>
      </div>
      <div className="text-right">
        {isLoading && <p className="text-sm text-slate-400 animate-pulse">Updating...</p>}
        {error && <p className="text-sm text-rose-500">{error}</p>}
        {convertedAmount !== null && !isLoading && !error && (
          <p className="text-2xl font-bold text-indigo-600">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: selectedCurrency }).format(convertedAmount)}
          </p>
        )}
      </div>
    </div>
  );
}

export default CurrencyConverter;