import React from 'react';
import { Instagram, ExternalLink } from 'lucide-react';

const InstagramFeed = () => {
  const instagramPosts = [
    "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    "https://images.pexels.com/photos/5480696/pexels-photo-5480696.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop",
    "https://images.pexels.com/photos/7679731/pexels-photo-7679731.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop"
  ];

  const handleInstagramClick = () => {
    window.open('https://instagram.com/needleandtee', '_blank');
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            <span className="font-dancing text-[#F4D03F]">Follow</span> Our Journey
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            See our latest creations and behind-the-scenes moments
          </p>
          
          <button
            onClick={handleInstagramClick}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-[#F4D03F] to-[#E6C200] hover:from-[#E6C200] hover:to-[#D4B000] text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            <Instagram className="w-6 h-6" />
            @needleandtee
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg"
              onClick={handleInstagramClick}
            >
              <img
                src={post}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;