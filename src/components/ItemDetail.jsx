// ItemDetail — shows more info about the selected item.
export default function ItemDetail({ item, onClose }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px' }}>
      <h2>Item Details</h2>
      <p>ID: {item.id}</p>
      <p>{`Price: ${item.price ?? 'N/A'}`}</p>
      <button onClick={onClose}>Close</button>
    </div>
  );
}