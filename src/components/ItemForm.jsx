import { useState } from "react";

export default function ItemForm({ onSubmit, initialData = {} }) {
  const [name, setName] = useState(initialData.name || "");
  const [description, setDescription] = useState(initialData.description || "");
  const [price, setPrice] = useState(initialData.price || 0);
  const [category, setCategory] = useState(initialData.category || "");
  const [rating, setRating] = useState(initialData.rating || 0);
  const [images, setImages] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price);
    formData.append("category", category);
    formData.append("rating", rating);
    for (const file of images) formData.append("images", file);
    onSubmit(formData);
    
    // Reset form if not editing
    if (!initialData.name) {
      setName("");
      setDescription("");
      setPrice(0);
      setCategory("");
      setRating(0);
      setImages([]);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Product Name</label>
        <input 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          placeholder="Enter product name" 
          required 
        />
      </div>
      
      <div className="form-group">
        <label>Description</label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Enter product description" 
          rows="3"
          required 
        />
      </div>
      
      <div className="form-group">
        <label>Price (₹)</label>
        <input 
          type="number" 
          value={price} 
          onChange={(e) => setPrice(e.target.value)} 
          placeholder="0" 
          min="0"
          step="0.01"
          required
        />
      </div>
      
      <div className="form-group">
        <label>Category</label>
        <input 
          value={category} 
          onChange={(e) => setCategory(e.target.value)} 
          placeholder="e.g., Rings, Necklaces, Bracelets" 
          required
        />
      </div>
      
      <div className="form-group">
        <label>Rating (1-5)</label>
        <input 
          type="number" 
          value={rating} 
          onChange={(e) => setRating(e.target.value)} 
          placeholder="5" 
          min="0" 
          max="5" 
          required
        />
      </div>
      
      <div className="form-group">
        <label>Product Images</label>
        <input 
          type="file" 
          multiple 
          accept="image/*"
          onChange={(e) => setImages([...e.target.files])} 
        />
        <small style={{color: '#6b7280', fontSize: '12px'}}>
          You can select multiple images (max 5)
        </small>
      </div>
      
      <button type="submit" className="btn btn-primary">
        {initialData.name ? 'Update Product' : 'Add Product'}
      </button>
    </form>
  );
}
