import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Star, Plus, Minus, ShoppingCart } from 'lucide-react';
import { products } from '../data/products';
import ProductRecommendations from '../components/ProductRecommendations';

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id || '1'));
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('Black');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return <div>Product not found</div>;
  }

  const colors = ['Black', 'White', 'Navy', 'Gray'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  
  const originalPrice = product.originalPrice;
  const discountedPrice = product.price;
  const discount = Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
  
  const subtotal = discountedPrice * quantity;
  const bulkDiscount = quantity >= 2 ? 50 : 0;
  const total = subtotal - bulkDiscount;

  const handleQuantityChange = (change: number) => {
    setQuantity(Math.max(1, quantity + change));
  };

  const handleBuyNow = () => {
    const orderDetails = `🛍️ *New Order from Needle and Tee*

📦 *Product:* ${product.name}
💰 *Price:* ₹${discountedPrice} (${discount}% off from ₹${originalPrice})
🎨 *Color:* ${selectedColor}
📏 *Size:* ${selectedSize}
🔢 *Quantity:* ${quantity}

💵 *Subtotal:* ₹${subtotal}
${bulkDiscount > 0 ? `🎉 *Bulk Discount:* -₹${bulkDiscount}` : ''}
💳 *Total Amount:* ₹${total}

Please confirm this order and share payment details. Thank you! 🙏`;

    const encodedMessage = encodeURIComponent(orderDetails);
    window.open(`https://wa.me/1234567890?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#FFB5A7] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Collection
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-xl bg-white shadow-lg">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <button className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-white transition-colors">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index 
                      ? 'border-[#FFB5A7] ring-2 ring-[#FFB5A7]/30' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                {product.name}
              </h1>
              <p className="text-gray-600 text-lg">{product.description}</p>
              
              <div className="flex items-center gap-2 mt-3">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F4D03F] text-[#F4D03F]" />
                  ))}
                </div>
                <span className="text-gray-500 text-sm">(127 reviews)</span>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-gradient-to-r from-[#FFB5A7]/10 to-[#C8A2C8]/10 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl font-bold text-gray-800">₹{discountedPrice}</span>
                <span className="text-xl text-gray-500 line-through">₹{originalPrice}</span>
                <span className="bg-[#B8E6B8] text-green-800 px-2 py-1 rounded-full text-sm font-semibold">
                  {discount}% OFF
                </span>
              </div>
              {quantity >= 2 && (
                <div className="bg-[#F4D03F] text-black px-3 py-2 rounded-lg text-sm font-semibold">
                  🎉 Buy 2 and get ₹50 off! (Applied automatically)
                </div>
              )}
            </div>

            {/* Product Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                <div className="w-2 h-2 bg-[#FFB5A7] rounded-full"></div>
                <span className="text-sm font-medium">Hand Embroidered</span>
              </div>
              <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                <div className="w-2 h-2 bg-[#B8E6B8] rounded-full"></div>
                <span className="text-sm font-medium">Premium Cotton</span>
              </div>
              <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                <div className="w-2 h-2 bg-[#C8A2C8] rounded-full"></div>
                <span className="text-sm font-medium">Unique Design</span>
              </div>
              <div className="flex items-center gap-2 bg-white p-3 rounded-lg shadow-sm">
                <div className="w-2 h-2 bg-[#F4D03F] rounded-full"></div>
                <span className="text-sm font-medium">Machine Washable</span>
              </div>
            </div>

            {/* Color Selection */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Color</h3>
              <div className="flex gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border-2 transition-all ${
                      selectedColor === color
                        ? 'border-[#FFB5A7] bg-[#FFB5A7] text-white'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Size</h3>
              <div className="flex gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border-2 transition-all ${
                      selectedSize === size
                        ? 'border-[#C8A2C8] bg-[#C8A2C8] text-white'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border-2 border-gray-200 rounded-lg">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {quantity >= 2 && (
                  <span className="text-[#B8E6B8] font-semibold text-sm">
                    ✨ Bulk discount applied!
                  </span>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-4 rounded-xl shadow-sm border">
              <h4 className="font-semibold text-gray-800 mb-3">Order Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({quantity} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                {bulkDiscount > 0 && (
                  <div className="flex justify-between text-[#B8E6B8]">
                    <span>Bulk Discount</span>
                    <span>-₹{bulkDiscount}</span>
                  </div>
                )}
                <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-gradient-to-r from-[#FFB5A7] to-[#FF9F8E] hover:from-[#FF9F8E] hover:to-[#FF8A75] text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Buy Now on WhatsApp
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-[#C8A2C8] transition-colors">
                <Share2 className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Recommendations */}
        <ProductRecommendations currentProductId={product.id} />
      </div>
    </div>
  );
};

export default ProductPage;