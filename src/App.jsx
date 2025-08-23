import { useEffect, useState } from "react";
import { fetchItems, addItem, editItem, deleteItem, adminLogin, adminRegister } from "./api";
import ItemForm from "./components/ItemForm";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [authed, setAuthed] = useState(!!localStorage.getItem("admin_token"));
  const [mode, setMode] = useState('login');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminSecret, setAdminSecret] = useState("");

  useEffect(() => {
    if (authed) loadItems();
  }, [authed]);

  const loadItems = async () => {
    const { data } = await fetchItems();
    setItems(data);
  };

  const handleAdd = async (formData) => {
    await addItem(formData);
    loadItems();
  };

  const handleEdit = async (formData) => {
    await editItem(editingItem._id, formData);
    setEditingItem(null);
    loadItems();
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await adminLogin(email, password);
      if (data?.token) {
        localStorage.setItem("admin_token", data.token);
        setAuthed(true);
      }
    } catch (err) {
      alert("Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const { data } = await adminRegister(name, email, password, adminSecret);
      if (data?.token) {
        localStorage.setItem("admin_token", data.token);
        setAuthed(true);
      }
    } catch (err) {
      alert("Registration failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setAuthed(false);
  };

  if (!authed) {
    return (
      <div className="auth-container">
        <h1>Admin Panel</h1>
        <div className="auth-tabs">
          <div 
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => setMode('login')}
          >
            Login
          </div>
          <div 
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => setMode('register')}
          >
            Register
          </div>
        </div>
        
        <div className={`auth-form ${mode === 'login' ? 'active' : ''}`}>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="admin@example.com" 
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password" 
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
              Login
            </button>
          </form>
        </div>

        <div className={`auth-form ${mode === 'register' ? 'active' : ''}`}>
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Name</label>
              <input 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Admin Name" 
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="admin@example.com" 
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Password" 
                required
              />
            </div>
            <div className="form-group">
              <label>Admin Secret</label>
              <input 
                value={adminSecret} 
                onChange={(e) => setAdminSecret(e.target.value)} 
                placeholder="Admin Secret Key" 
                required
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
              Register
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
      </div>
      
      <div className="admin-form">
        <h2>{editingItem ? 'Edit Product' : 'Add New Product'}</h2>
        {editingItem ? (
          <ItemForm onSubmit={handleEdit} initialData={editingItem} />
        ) : (
          <ItemForm onSubmit={handleAdd} />
        )}
      </div>

      <div className="products-grid">
        {items.map(item => (
          <div key={item._id} className="product-card">
            <h3>{item.name}</h3>
            {Array.isArray(item.images) && item.images[0] && (
              <img src={item.images[0]} alt={item.name} />
            )}
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Price:</strong> ₹{item.price}</p>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Rating:</strong> {item.rating}/5</p>
            <div className="product-actions">
              <button 
                onClick={() => setEditingItem(item)} 
                className="btn btn-primary"
              >
                Edit
              </button>
              <button 
                onClick={() => deleteItem(item._id).then(loadItems)} 
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
