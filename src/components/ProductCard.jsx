import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 flex flex-col gap-2 border border-gray-100 hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full w-fit">{product.category}</span>
      <p className="text-indigo-600 font-bold text-xl">${product.price}</p>
      <p className="text-sm text-gray-500">Stock: {product.stock}</p>
      <Link
        to={`/products/${product.id}`}
        className="mt-auto text-center bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
      >
        View Details
      </Link>
    </div>
  );
};

export default ProductCard;
