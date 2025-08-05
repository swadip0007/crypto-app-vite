import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="bg-gray-900 px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Crypto Tracker</h1>
        <div className="flex gap-4">
            <Link
            to="/login"
            className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
              location.pathname === ''
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 hover:bg-gray-600 text-white'
            }`}
          >
            Login Page
          </Link>
          <Link
            to="/"
            className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
              location.pathname === '/'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 hover:bg-gray-600 text-white'
            }`}
          >
            Home
          </Link>
         
          <Link
            to="/coins"
            className={`px-4 py-2 rounded-full font-medium transition-all duration-200 ${
              location.pathname === '/coins'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-gray-700 hover:bg-gray-600 text-white'
            }`}
          >
            Coin List
          </Link>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
