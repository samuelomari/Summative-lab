import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddProduct = ({ addProduct }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', price: '', category: '', description: '', stock: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await addProduct({ ...formData, price: parseFloat(formData.price), stock: parseInt(formData.stock) });
    setSubmitting(false);
    navigate('/products');
  };

  const inputClass = "w-full border border-gray-200 rounded-lg px-4 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400";
  const labelClass = "text-xs font-semibold text-gray-500 uppercase tracking-wide";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-lg">
        <button onClick={() => navigate('/products')} className="text-indigo-500 text-sm mb-5 hover:underline">
          ← Back to Products
        </button>
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Add a New Product</h1>
        <p className="text-sm text-gray-400 mb-6">Fill in the details below and it'll show up in your store right away.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className={labelClass}>Product Name</label>
            <input type="text" name="name" placeholder="e.g. Wireless Headphones" value={formData.name} onChange={handleChange} required className={`${inputClass} mt-1`} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Price ($)</label>
              <input type="number" name="price" placeholder="0.00" step="0.01" min="0" value={formData.price} onChange={handleChange} required className={`${inputClass} mt-1`} />
            </div>
            <div>
              <label className={labelClass}>Stock</label>
              <input type="number" name="stock" placeholder="0" min="0" value={formData.stock} onChange={handleChange} required className={`${inputClass} mt-1`} />
            </div>
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <input type="text" name="category" placeholder="e.g. Electronics" value={formData.category} onChange={handleChange} required className={`${inputClass} mt-1`} />
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea name="description" placeholder="What makes this product great?" value={formData.description} onChange={handleChange} required rows={3} className={`${inputClass} mt-1`} />
          </div>
          <div className="flex gap-3 mt-2">
            <button type="submit" disabled={submitting} className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-60">
              {submitting ? 'Adding...' : '+ Add Product'}
            </button>
            <button type="button" onClick={() => navigate('/products')} className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;
