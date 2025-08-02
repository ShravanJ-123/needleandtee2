import React from 'react';
import { MessageCircle, Instagram, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/1234567890', '_blank');
  };

  const handleInstagramClick = () => {
    window.open('https://instagram.com/needleandtee', '_blank');
  };

  const handleEmailClick = () => {
    window.open('mailto:hello@needleandtee.com', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <h3 className="font-dancing text-4xl text-[#FFB5A7] mb-4">
              Needle and Tee
            </h3>
            <p className="text-gray-300 mb-6 max-w-md">
              Handcrafted embroidery meets modern fashion. Each piece tells a story, each stitch carries passion.
            </p>
            <div className="flex gap-4">
              <button
                onClick={handleWhatsAppClick}
                className="bg-[#25D366] hover:bg-[#1DA851] p-3 rounded-full transition-colors transform hover:scale-110"
              >
                <MessageCircle className="w-6 h-6" />
              </button>
              <button
                onClick={handleInstagramClick}
                className="bg-gradient-to-r from-[#F4D03F] to-[#E6C200] hover:from-[#E6C200] hover:to-[#D4B000] p-3 rounded-full transition-all transform hover:scale-110"
              >
                <Instagram className="w-6 h-6 text-black" />
              </button>
              <button
                onClick={handleEmailClick}
                className="bg-[#C8A2C8] hover:bg-[#B891B8] p-3 rounded-full transition-colors transform hover:scale-110"
              >
                <Mail className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#about" className="hover:text-[#FFB5A7] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#FFB5A7] transition-colors">
                  Our Collection
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#FFB5A7] transition-colors">
                  Customer Reviews
                </a>
              </li>
              <li>
                <button onClick={handleInstagramClick} className="hover:text-[#FFB5A7] transition-colors">
                  Instagram
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Get in Touch</h4>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>+1 (234) 567-8900</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#C8A2C8]" />
                <span>hello@needleandtee.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-[#F4D03F]" />
                <span>@needleandtee</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#B8E6B8]" />
                <span>Made with ♥ worldwide</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Needle and Tee. All rights reserved. | Handcrafted with love and pixels.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;