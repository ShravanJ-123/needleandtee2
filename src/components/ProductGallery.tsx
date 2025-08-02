import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Eye } from 'lucide-react';
import { products } from '../data/products';

const ProductGallery = () => {
  const handleQuickWhatsApp = (productName: string) => {
    const message = `Hi! I'm interested in the "${productName}" t-shirt from Needle and Tee. Please share the details!`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/1234567890?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="products" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            <span className="font-dancing text-[#B8E6B8]">Our</span> Collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Each piece is a unique work of art, carefully embroidered to perfection
          </p>
          <div className="w-24 h-1 bg-[#B8E6B8] mx-auto mt-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                {/* Product Images with Hover Effect */}
                <div className="relative w-full h-64">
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
                
                {/* Overlay with Actions */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex gap-3">
                    <Link
                      to={`/product/${product.id}`}
                      className="bg-white/90 hover:bg-white p-3 rounded-full transition-all transform hover:scale-110"
                    >
                      <Eye className="w-5 h-5 text-gray-800" />
                    </Link>
                    <button
                      onClick={() => handleQuickWhatsApp(product.name)}
                      className="bg-[#25D366] hover:bg-[#1DA851] p-3 rounded-full transition-all transform hover:scale-110"
                    >
                      <MessageCircle className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>

                {/* Discount Badge */}
                {product.originalPrice > product.price && (
                  <div className="absolute top-3 left-3 bg-[#B8E6B8] text-green-800 px-2 py-1 rounded-full text-xs font-bold">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#C8A2C8] transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-3 text-sm">{product.description}</p>
                
                {/* Pricing */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-gray-800">₹{product.price}</span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="flex-1 bg-gradient-to-r from-[#C8A2C8] to-[#B891B8] hover:from-[#B891B8] hover:to-[#A680A6] text-white py-2 px-4 rounded-lg font-semibold text-sm transition-all duration-300 transform hover:scale-105 text-center"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => handleQuickWhatsApp(product.name)}
                    className="bg-[#25D366] hover:bg-[#1DA851] text-white p-2 rounded-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;