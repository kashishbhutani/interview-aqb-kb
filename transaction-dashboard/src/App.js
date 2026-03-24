import './App.css';
import { useEffect, useState } from 'react';

const categories = ["all", "food", "transport", "utilities", "entertainment", "health", "other"]
const transactionApi = "http://localhost:3000/api/transactions"
const sampleData = [
  {
    id: 1,
    description: "Transaction One",
    amount: 200,
    category: "food",
    status: "settled"
  },
  {
    id: 2,
    description: "Transaction Two",
    amount: 40,
    category: "transport",
    status: "settled"
  }
]

function App() {
  const [category, setCategory] = useState('all')
  const [transactions, setTransactions] = useState([]);
  const [filtered, setCategoryFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(transactionApi)
      .then(response => {
        if (!response.ok) throw new Error("API failed");
        return response.json();
      })
      .then(data => {
        setTransactions(data);
        setCategoryFiltered(data);
        setLoading(false);
      }).catch(()=>{
        setError("Failed To Fetch Transaction Data")
        setTransactions(sampleData);
        setCategoryFiltered(sampleData);
        setLoading(false);
      })
  }, []);

  useEffect(() => {
    if (category === "all") {
      setCategoryFiltered(transactions);
    } else {
      setCategoryFiltered(transactions.filter(item => item.category === category));
    }
  }, [category, transactions]);

const totalSpent = filtered.reduce((sum, t) => sum + Math.abs(t.amount), 0);

  if (loading) return <p>Loading...</p>;
  if (error) {error && <p style={{ color: 'red' }}>{error}</p>}

  return (
    <div className="App">
      <header className="App-header">
        <h2> Transaction Dashboard </h2>

        <select onChange={(e) => setCategory(e.target.value)} >
          {categories.map(category => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <ul>
          <h2>Description | Amount | Category | Status</h2>
          {filtered.map(transaction => {
            return (
              <li key={transaction.id}>
                {transaction.description} | ${transaction.amount} | {transaction.category} | {transaction.status}
              </li>
            )
          })}
        </ul>
        <h3>Total Spent: ${totalSpent}</h3>
      </header>
    </div>
  );
}

export default App;
