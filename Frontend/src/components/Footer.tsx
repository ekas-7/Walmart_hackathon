
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4">All Departments</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Auto & Tires</a></li>
              <li><a href="#" className="hover:underline">Baby</a></li>
              <li><a href="#" className="hover:underline">Beauty</a></li>
              <li><a href="#" className="hover:underline">Books</a></li>
              <li><a href="#" className="hover:underline">Cell Phones</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Help Center</a></li>
              <li><a href="#" className="hover:underline">Track Your Order</a></li>
              <li><a href="#" className="hover:underline">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:underline">Shipping Info</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Get to Know Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Our Company</a></li>
              <li><a href="#" className="hover:underline">Sell on Walmart</a></li>
              <li><a href="#" className="hover:underline">Press Room</a></li>
              <li><a href="#" className="hover:underline">Sustainability</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Connect with Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Facebook</a></li>
              <li><a href="#" className="hover:underline">Twitter</a></li>
              <li><a href="#" className="hover:underline">Instagram</a></li>
              <li><a href="#" className="hover:underline">YouTube</a></li>
              <li><a href="#" className="hover:underline">Newsletter</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 Walmart Clone. All rights reserved. Built for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
