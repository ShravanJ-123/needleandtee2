import React from 'react';
import { Heart, Scissors, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[#F8F9FA] to-[#E8F5E8]">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            <span className="font-dancing text-[#C8A2C8]">About</span> Our Brand
          </h2>
          <div className="w-24 h-1 bg-[#FFB5A7] mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              At <span className="font-bold text-[#C8A2C8]">Needle and Tee</span>, we believe that fashion should be more than just clothing — it should be a canvas for artistic expression. Each of our t-shirts is lovingly hand-embroidered by skilled artisans who pour their passion into every stitch.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed">
              Our journey began with a simple idea: to create wearable art that tells a story. Every design is carefully crafted to stand out from the crowd, combining modern aesthetics with traditional embroidery techniques.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Heart className="w-5 h-5 text-[#FFB5A7]" />
                <span className="text-sm font-medium">Handmade with Love</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Scissors className="w-5 h-5 text-[#B8E6B8]" />
                <span className="text-sm font-medium">Premium Quality</span>
              </div>
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
                <Sparkles className="w-5 h-5 text-[#F4D03F]" />
                <span className="text-sm font-medium">Unique Designs</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
              alt="Embroidery process"
              className="rounded-lg shadow-xl w-full h-96 object-cover"
            />
            <div className="absolute -bottom-4 -right-4 bg-[#FFB5A7] p-4 rounded-lg shadow-lg">
              <p className="font-dancing text-2xl text-white">Handcrafted</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;