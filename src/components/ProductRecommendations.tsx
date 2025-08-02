import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { products } from '../data/products';

interface ProductRecommendationsProps {
  currentProductId: number;
}

const ProductRecommendations: React.FC<ProductRecommendationsProps> = ({ currentProductId }) => {
  const recommendedProducts = products
    .filter(product => product.id !== currentProductId)
    .slice(0, 4);

  const handleQuickWhatsApp = (productName: string) => {
    const message = `Hi! I'm interested in the "${productName}" t-shirt from Needle and Tee. Please share the details!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/1234567890?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="mt-16 pt-16 border-t border-gray-200">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          <span className="font-dancing text-[#FFB5A7]">You Might</span> Also Like
        </h2>
        <p className="text-gray-600">Discover more handcrafted designs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recommendedProducts.map((product) => (
          <div
            key={product.id}
            className="group bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
          >
            <div className="relative overflow-hidden">
              <div className="relative w-full h-48">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                />
                <img
                  src={product.hoverImage}
                  alt={`${product.name} detailed view`}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-300 opacity-0 group-hover:opacity-100 group-hover:scale-110"
                />
              </div>
              
              {product.originalPrice > product.price && (
                <div className="absolute top-2 left-2 bg-[#B8E6B8] text-green-800 px-2 py-1 rounded-full text-xs font-bold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                </div>
              )}
            </div>
            
            <div className="p-4">
              <h3 className="font-bold text-gray-800 mb-1 group-hover:text-[#C8A2C8] transition-colors">
                {product.name}
              </h3>
              <p className="text-gray-600 text-sm mb-3">{product.description}</p>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-gray-800">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                )}
              </div>
              
              <div className="flex gap-2">
                <Link
                  to={`/product/${product.id}`}
                  className="flex-1 bg-gradient-to-r from-[#FFB5A7] to-[#FF9F8E] hover:from-[#FF9F8E] hover:to-[#FF8A75] text-white py-2 px-3 rounded-lg font-semibold text-sm transition-all duration-300 text-center"
                >
                  View
                </Link>
                <button
                  onClick={() => handleQuickWhatsApp(product.name)}
                  className="bg-[#25D366] hover:bg-[#1DA851] text-white p-2 rounded-lg transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductRecommendations;