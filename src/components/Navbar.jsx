import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `font-medium transition-colors ${
      pathname === path ? 'text-white underline underline-offset-4' : 'text-indigo-200 hover:text-white'
    }`;

  return (
    <nav className="bg-indigo-700 text-white px-8 py-4 flex items-center justify-between shadow-md">
      <Link to="/" className="text-xl font-bold tracking-wide hover:opacity-90 transition-opacity">
        🛒 E-Commerce Admin
      </Link>
      <div className="flex gap-8">
        <Link to="/" className={linkClass('/')}>Home</Link>
        <Link to="/products" className={linkClass('/products')}>Products</Link>
        <Link to="/add-product" className={linkClass('/add-product')}>Add Product</Link>
      </div>
    </nav>
  );
};

export default Navbar;
