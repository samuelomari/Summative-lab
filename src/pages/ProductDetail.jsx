import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:3001/products';

const ProductDetail = ({ updateProduct, deleteProduct }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(data => { setProduct(data); setFormData(data); })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    const updated = await updateProduct(id, {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
    });
    setProduct(updated);
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"? This can't be undone.`)) {
      await deleteProduct(id);
      navigate('/products');
    }
  };

  const inputClass = "w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-50";

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <p className="text-indigo-500 text-lg animate-pulse">Fetching product details...</p>
    </div>
  );

  if (notFound) return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
      <p className="text-2xl">😕</p>
      <p className="text-gray-700 font-semibold text-lg">We couldn't find that product.</p>
      <p className="text-gray-400 text-sm">It may have been deleted or the link is wrong.</p>
      <button onClick={() => navigate('/products')} className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
        Back to Products
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-lg">
        <button onClick={() => navigate('/products')} className="text-indigo-500 text-sm mb-5 hover:underline flex items-center gap-1">
          ← Back to Products
        </button>

        {saved && (
          <div className="mb-4 bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2 rounded-lg">
            ✅ Changes saved successfully!
          </div>
        )}

        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
            <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full mt-1 inline-block">{product.category}</span>
          </div>
          <span className="text-2xl font-bold text-indigo-600">${product.price}</span>
        </div>

        {!isEditing ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-gray-600"><span className="font-semibold text-gray-700">Stock available:</span> {product.stock} units</p>
            <p className="text-sm text-gray-600"><span className="font-semibold text-gray-700">About this product:</span> {product.description}</p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setIsEditing(true)} className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                ✏️ Edit Product
              </button>
              <button onClick={handleDelete} className="flex-1 bg-red-50 text-red-500 border border-red-200 py-2 rounded-lg font-semibold hover:bg-red-100 transition-colors">
                🗑️ Delete
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Product Name</label>
            <input name="name" value={formData.name} onChange={handleChange} className={inputClass} />
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Price ($)</label>
            <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} className={inputClass} />
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</label>
            <input name="category" value={formData.category} onChange={handleChange} className={inputClass} />
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Stock</label>
            <input name="stock" type="number" value={formData.stock} onChange={handleChange} className={inputClass} />
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className={inputClass} />
            <div className="flex gap-3 mt-2">
              <button onClick={handleUpdate} className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                Save Changes
              </button>
              <button onClick={() => { setIsEditing(false); setFormData(product); }} className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
