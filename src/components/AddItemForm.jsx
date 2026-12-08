// AddItemForm — validates the name, then POSTs the new item to the API.
import { useState } from 'react';

const API_BASE = '/api/items';

export default function AddItemForm({ onAdded }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault(); // stop page reload

    // 1. Client-side validation: name can't be empty
    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }

    try {
      // 2. Send POST request with the new item as JSON
      let response = await fetch(API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim() })
      });

      if (response.status === 201 || response.status === 200) {
        let newItem = await response.json();
        onAdded(newItem); // 3. Tell App to add it to the list
        setName('');
        setMessage('');
      } else {
        setMessage('Could not add the item.');
      }
    } catch (err) {
      setMessage('Network problem, try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="name">Name</label>{' '}
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} />{' '}
      <button type="submit">Add Item</button>
      {message && <p style={{ color: 'red' }}>{message}</p>}
    </form>
  );
}