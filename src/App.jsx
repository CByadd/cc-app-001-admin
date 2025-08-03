import { useEffect, useState } from "react";
import { fetchItems, addItem, editItem, deleteItem } from "./api";
import ItemForm from "./components/ItemForm";

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const loadItems = async () => {
    const { data } = await fetchItems();
    setItems(data);
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleAdd = async (formData) => {
    await addItem(formData);
    loadItems();
  };

  const handleEdit = async (formData) => {
    await editItem(editingItem._id, formData);
    setEditingItem(null);
    loadItems();
  };

  return (
    <div>
      <h1>Admin Panel</h1>
      {editingItem ? (
        <ItemForm onSubmit={handleEdit} initialData={editingItem} />
      ) : (
        <ItemForm onSubmit={handleAdd} />
      )}
      <ul>
        {items.map(item => (
          <li key={item._id}>
            <h3>{item.name}</h3>
            <img src={item.imageUrl} alt="" width={100} />
            <p>{item.description}</p>
            <button onClick={() => setEditingItem(item)}>Edit</button>
            <button onClick={() => deleteItem(item._id).then(loadItems)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
