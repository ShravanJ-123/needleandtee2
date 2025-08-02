export interface Product {
  id: number;
  name: string;
  image: string;
  hoverImage: string;
  images: string[];
  description: string;
  price: number;
  originalPrice: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Sunset Bloom",
    image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Delicate floral embroidery with sunset-inspired colors",
    price: 899,
    originalPrice: 1299
  },
  {
    id: 2,
    name: "Ocean Dreams",
    image: "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/7679730/pexels-photo-7679730.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Wave-inspired design with ocean blue threads",
    price: 799,
    originalPrice: 1199
  },
  {
    id: 3,
    name: "Mountain Peak",
    image: "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/8532617/pexels-photo-8532617.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Geometric mountain pattern with earthy tones",
    price: 949,
    originalPrice: 1399
  },
  {
    id: 4,
    name: "Butterfly Garden",
    image: "https://images.pexels.com/photos/7679731/pexels-photo-7679731.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/7679731/pexels-photo-7679731.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/7679731/pexels-photo-7679731.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/7679731/pexels-photo-7679731.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/7679731/pexels-photo-7679731.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Colorful butterfly motifs with vibrant details",
    price: 1099,
    originalPrice: 1499
  },
  {
    id: 5,
    name: "Cosmic Night",
    image: "https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/8532618/pexels-photo-8532618.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Stars and moon embroidery with metallic threads",
    price: 1199,
    originalPrice: 1599
  },
  {
    id: 6,
    name: "Forest Whisper",
    image: "https://images.pexels.com/photos/7679732/pexels-photo-7679732.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/7679732/pexels-photo-7679732.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/7679732/pexels-photo-7679732.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/7679732/pexels-photo-7679732.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/7679732/pexels-photo-7679732.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Leaf and tree patterns with natural green hues",
    price: 849,
    originalPrice: 1249
  },
  {
    id: 7,
    name: "Desert Rose",
    image: "https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/8532619/pexels-photo-8532619.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Cactus and flower design with desert-inspired colors",
    price: 999,
    originalPrice: 1349
  },
  {
    id: 8,
    name: "City Lights",
    image: "https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop",
    hoverImage: "https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop&crop=center",
    images: [
      "https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      "https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=center",
      "https://images.pexels.com/photos/7679733/pexels-photo-7679733.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop&crop=top"
    ],
    description: "Urban skyline embroidery with neon-inspired threads",
    price: 1149,
    originalPrice: 1549
  }
];