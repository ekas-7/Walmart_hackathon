
import React from 'react';
import { useNavigate } from 'react-router-dom';

const categories = [
  { name: 'Electronics', icon: '📱', color: 'bg-blue-100' },
  { name: 'Groceries', icon: '🛒', color: 'bg-green-100' },
  { name: 'Home & Garden', icon: '🏠', color: 'bg-yellow-100' },
  { name: 'Fashion', icon: '👕', color: 'bg-pink-100' },
  { name: 'Automotive', icon: '🚗', color: 'bg-gray-100' },
  { name: 'Health & Beauty', icon: '💄', color: 'bg-purple-100' },
  { name: 'Sports', icon: '⚽', color: 'bg-orange-100' },
  { name: 'Toys', icon: '🧸', color: 'bg-red-100' },
];

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName: string) => {
    const categorySlug = categoryName.toLowerCase().replace(/\s+/g, '-');
    navigate(`/category/${categorySlug}`);
  };

  return (
    <section className="py-8 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <div
              key={category.name}
              onClick={() => handleCategoryClick(category.name)}
              className={`${category.color} rounded-lg p-4 text-center hover:scale-105 transition-transform cursor-pointer`}
            >
              <div className="text-3xl mb-2">{category.icon}</div>
              <h3 className="text-sm font-semibold text-gray-800">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
