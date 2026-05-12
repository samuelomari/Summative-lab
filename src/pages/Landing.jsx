import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="text-5xl mb-4">🛒</span>
      <h1 className="text-4xl font-bold text-indigo-700 mb-3">Your Store, Under Control</h1>
      <p className="text-gray-500 text-lg mb-12 max-w-lg">
        Welcome to your e-commerce admin portal. Add products, update prices, manage stock — all in one place.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 w-full max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="text-3xl mb-3">📦</div>
          <h4 className="font-semibold text-gray-800 mb-1">Product Management</h4>
          <p className="text-sm text-gray-400">Add, edit, and remove products whenever you need to.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="text-3xl mb-3">🔍</div>
          <h4 className="font-semibold text-gray-800 mb-1">Instant Search</h4>
          <p className="text-sm text-gray-400">Find any product in seconds with live search filtering.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div className="text-3xl mb-3">💰</div>
          <h4 className="font-semibold text-gray-800 mb-1">Price & Stock Control</h4>
          <p className="text-sm text-gray-400">Keep your pricing and inventory always up to date.</p>
        </div>
      </div>

      <div className="flex gap-4">
        <Link to="/products" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors shadow-sm">
          View Products
        </Link>
        <Link to="/add-product" className="bg-white text-indigo-600 border border-indigo-200 px-8 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition-colors shadow-sm">
          Add a Product
        </Link>
      </div>
    </div>
  );
};

export default Landing;
