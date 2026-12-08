// ItemList — shows the names of all items. Clicking a name opens its details.
export default function ItemList({ items, onSelect }) {
  if (items.length === 0) {
    return <p>No items found.</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} onClick={() => onSelect(item)} style={{ cursor: 'pointer' }}>
          {item.name}
        </li>
      ))}
    </ul>
  );
}