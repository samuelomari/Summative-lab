import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';

const Products = ({ products, loading, error }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <p className="text-indigo-500 text-lg animate-pulse">Loading your products...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-3">
      <p className="text-2xl">⚠️</p>
      <p className="text-gray-700 font-semibold text-lg">Couldn't connect to the server</p>
      <p className="text-gray-400 text-sm">Make sure json-server is running:</p>
      <code className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm">npm run server</code>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Products</h1>
          <p className="text-sm text-gray-400 mt-1">{products.length} product{products.length !== 1 ? 's' : ''} in your store</p>
        </div>
        <div className="flex items-center gap-3">
          <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
          <Link to="/add-product" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors whitespace-nowrap">
            + Add Product
          </Link>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-24 gap-3">
          <p className="text-4xl">🔍</p>
          <p className="text-gray-600 font-semibold text-lg">
            {searchTerm ? `No results for "${searchTerm}"` : "No products yet"}
          </p>
          <p className="text-gray-400 text-sm">
            {searchTerm ? 'Try a different search term.' : 'Get started by adding your first product.'}
          </p>
          {!searchTerm && (
            <Link to="/add-product" className="mt-2 bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
              Add a Product
            </Link>
          )}
        </div>
      )}
    </div>
  );
};

export default Products;
