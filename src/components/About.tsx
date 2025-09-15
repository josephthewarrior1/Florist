import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Heart, Truck, Shield, Sprout } from 'lucide-react';

const FlowerOfTheWeek: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  
  const featuredFlowers = [
    {
      id: 1,
      name: "Bouquet Mawar Merah",
      price: "Rp 325.000",
      rating: 4.9,
      reviews: 128,
      image: "/images/red-rose-bouquet.jpg",
      description: "Buket mawar merah segar dengan kemasan elegan, perfect untuk hadiah spesial."
    },
    {
      id: 2,
      name: "Tulip Pastel Collection",
      price: "Rp 275.000",
      rating: 4.8,
      reviews: 96,
      image: "/images/tulip-pastel.jpg",
      description: "Rangkaian tulip warna pastel yang lembut dan menawan."
    },
    {
      id: 3,
      name: "Orchid Elegance",
      price: "Rp 450.000",
      rating: 4.7,
      reviews: 84,
      image: "/images/orchid-elegance.jpg",
      description: "Anggrek premium dalam pot cantik, cocok untuk dekorasi meja."
    },
    {
      id: 4,
      name: "Sunflower Happiness",
      price: "Rp 285.000",
      rating: 4.9,
      reviews: 112,
      image: "/images/sunflower-bouquet.jpg",
      description: "Buket bunga matahari cerah yang membawa keceriaan."
    },
    {
      id: 5,
      name: "Lily White Dream",
      price: "Rp 350.000",
      rating: 4.8,
      reviews: 75,
      image: "/images/white-lily.jpg",
      description: "Rangkaian lily putih yang elegan dan beraroma wangi."
    },
    {
      id: 6,
      name: "Mixed Spring Blooms",
      price: "Rp 395.000",
      rating: 4.9,
      reviews: 135,
      image: "/images/mixed-spring.jpg",
      description: "Campuran bunga musim semi dengan warna-warna cerah."
    }
  ];

  // Check if mobile on component mount and resize
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => {
      window.removeEventListener('resize', checkIsMobile);
    };
  }, []);

  const nextSlide = () => {
    if (isMobile) {
      setCurrentIndex((prevIndex) => 
        prevIndex === featuredFlowers.length - 1 ? 0 : prevIndex + 1
      );
    } else {
      setCurrentIndex((prevIndex) => 
        prevIndex >= featuredFlowers.length - 2 ? 0 : prevIndex + 1
      );
    }
  };

  const prevSlide = () => {
    if (isMobile) {
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? featuredFlowers.length - 1 : prevIndex - 1
      );
    } else {
      setCurrentIndex((prevIndex) => 
        prevIndex === 0 ? featuredFlowers.length - 2 : prevIndex - 1
      );
    }
  };

  // Calculate visible flowers based on screen size
  const getVisibleFlowers = () => {
    if (isMobile) {
      return [featuredFlowers[currentIndex]];
    } else {
      return featuredFlowers.slice(currentIndex, currentIndex + 2);
    }
  };

  return (
    <section
      id="featured"
      className="py-16 md:py-20 bg-gradient-to-br from-pink-50 to-pink-100"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-gray-900">
            Bunga Pilihan Minggu Ini
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Temukan rangkaian bunga terpopuler kami yang selalu segar dan dipilih dengan cermat untuk Anda.
          </p>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-2 md:-translate-x-6 bg-white rounded-full p-2 md:p-3 shadow-lg z-10 hover:bg-pink-50 transition-colors"
            aria-label="Previous flowers"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-pink-600" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 md:translate-x-6 bg-white rounded-full p-2 md:p-3 shadow-lg z-10 hover:bg-pink-50 transition-colors"
            aria-label="Next flowers"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-pink-600" />
          </button>

          {/* Flowers Container */}
          <div className="overflow-hidden px-2 md:px-0">
            <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-6 md:gap-8`}>
              {getVisibleFlowers().map((flower) => (
                <div
                  key={flower.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-2/5">
                      <img
                        src={flower.image}
                        alt={flower.name}
                        className="w-full h-60 md:h-72 object-cover"
                      />
                    </div>
                    <div className="p-4 md:p-6 md:w-3/5">
                      <div className="flex justify-between items-start mb-3 md:mb-4">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900">{flower.name}</h3>
                        <span className="text-pink-600 font-bold text-base md:text-lg">{flower.price}</span>
                      </div>
                      
                      <div className="flex items-center mb-3 md:mb-4">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < Math.floor(flower.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs md:text-sm text-gray-600 ml-2">
                          {flower.rating} ({flower.reviews} ulasan)
                        </span>
                      </div>
                      
                      <p className="text-gray-600 text-sm md:text-base mb-4 md:mb-6">{flower.description}</p>
                      
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-3 md:space-y-0">
                        <button className="flex items-center text-pink-600 hover:text-pink-700 font-medium text-sm md:text-base">
                          <Heart className="h-4 w-4 md:h-5 md:w-5 mr-2" />
                          Wishlist
                        </button>
                        <button className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg transition-colors text-sm md:text-base">
                          Beli Sekarang
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-6 md:mt-8">
            {Array.from({ 
              length: isMobile ? featuredFlowers.length : featuredFlowers.length - 1 
            }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full mx-1 transition-all duration-300 ${
                  index === currentIndex ? 'w-6 md:w-8 bg-pink-600' : 'w-2 bg-pink-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-12 md:mt-16">
          <div className="bg-white rounded-xl p-4 md:p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-pink-100 rounded-full mb-3 md:mb-4">
              <Truck className="h-5 w-5 md:h-6 md:w-6 text-pink-600" />
            </div>
            <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">Gratis Pengiriman</h3>
            <p className="text-sm md:text-base text-gray-600">Untuk pembelian di atas Rp 500.000 di area Jabodetabek</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 md:p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-pink-100 rounded-full mb-3 md:mb-4">
              <Sprout className="h-5 w-5 md:h-6 md:w-6 text-pink-600" />
            </div>
            <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">Segar & Tahan Lama</h3>
            <p className="text-sm md:text-base text-gray-600">Bunga dipetik langsung dan dirawat dengan khusus</p>
          </div>
          
          <div className="bg-white rounded-xl p-4 md:p-6 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-pink-100 rounded-full mb-3 md:mb-4">
              <Shield className="h-5 w-5 md:h-6 md:w-6 text-pink-600" />
            </div>
            <h3 className="text-base md:text-lg font-semibold mb-1 md:mb-2">Kualitas Premium</h3>
            <p className="text-sm md:text-base text-gray-600">Setiap bunga dipilih dengan standar kualitas tertinggi</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlowerOfTheWeek;