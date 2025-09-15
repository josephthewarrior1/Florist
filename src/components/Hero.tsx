import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Heart, Truck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const flowerImages = [
    {
      src: '/images/bouquet-pink.jpg',
      title: 'Buket Mawar Pink Elegant',
      price: 'Rp 299.000'
    },
    {
      src: '/images/wedding-flowers.jpg',
      title: 'Rangkaian Bunga Pernikahan',
      price: 'Rp 899.000'
    },
    {
      src: '/images/rose-box.jpg', 
      title: 'Mawar dalam Kotak Premium',
      price: 'Rp 450.000'
    },
    {
      src: '/images/anniversary-flowers.jpg',
      title: 'Bunga Untuk Hari Istimewa',
      price: 'Rp 350.000'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === flowerImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? flowerImages.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-pink-50 to-pink-100">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Floating Flowers */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatPetals ${15 + Math.random() * 20}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${1 + Math.random() * 2}rem`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
          >
            ❀
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-left animate-fade-in pt-16 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-100 text-pink-800 mb-6">
              <Star className="w-4 h-4 fill-pink-500 text-pink-500" />
              <span className="text-sm font-medium">4.9/5 dari 1200+ ulasan</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              <span className="text-gray-900 block">Keindahan Bunga untuk</span>
              <span className="text-gray-900 block">Setiap Momen Spesial</span>
              <span className="text-gradient block mt-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-pink-700">
                Celestial Blooms
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Temukan rangkaian bunga terindah yang dibuat dengan penuh cinta untuk merayakan setiap momen berharga dalam hidup Anda.
            </p>
            
           
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg shadow-lg"
              >
                <a href="#products" className="flex items-center gap-2">
                  Jelajahi Koleksi
                  <ArrowRight className="h-5 w-5" />
                </a>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="border-pink-300 text-pink-600 hover:bg-pink-50 transition-all duration-300 px-8 py-4 text-lg"
              >
                <a href="#consultation">Konsultasi Gratis</a>
              </Button>
            </div>
          </div>

          {/* Carousel */}
          <div className="lg:w-1/2 mt-10 lg:mt-0 w-full">
            <div className="relative h-[500px] overflow-hidden rounded-2xl shadow-xl">
              <div className="relative h-full w-full">
                {flowerImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
                      <h3 className="text-xl font-semibold">{image.title}</h3>
                      <p className="text-pink-200 font-medium">{image.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-pink-700 rounded-full p-2 shadow-md transition-all duration-300"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-pink-700 rounded-full p-2 shadow-md transition-all duration-300"
                aria-label="Next slide"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
              
              {/* Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {flowerImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-white' : 'bg-white/50'}`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes floatPetals {
          0% { 
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          90% {
            opacity: 0.4;
          }
          100% { 
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .animate-float { animation: float 6s ease-in-out infinite; }

        @media (max-width: 640px) {
          .flex-shrink-0 { width: 120px; height: 120px; }
        }
      `}</style>
    </section>
  );
};

export default Hero;