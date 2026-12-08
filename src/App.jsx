// ITCS333 A7 — root component.
// Holds the state, fetches the items, and passes data down to the components.
import { useState, useEffect } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

const API_BASE = '/api/items';

export default function App() {
  // 1. State
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true); // true at start so "Loading..." shows right away
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null); // item clicked for the detail view

  // 2. Fetch the list once when the app loads
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    try {
      let response = await fetch(API_BASE);
      if (response.status === 200) {
        let data = await response.json();
        setItems(data);
      } else {
        // Error: status not 200 (e.g. 500)
        setError('Failed to load items.');
      }
    } catch (err) {
      // Error: no connection or JSON parsing error
      setError('Failed to load items.');
    } finally {
      setLoading(false);
    }
  }

  // 3. Called by the form after a successful POST -> add the new item to the list
  function handleAdded(newItem) {
    setItems([...items, newItem]);
  }

  // 4. Conditional rendering: loading -> error -> normal page
  if (loading) {
    return <p role="status">Loading...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <div>
      <h1>Items</h1>
      <AddItemForm onAdded={handleAdded} />
      <ItemList items={items} onSelect={setSelected} />
      {selected && <ItemDetail item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}