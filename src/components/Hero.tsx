import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rangka-teal-50 to-rangka-green-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-rangka-teal-300 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-rangka-green-300 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-rangka-teal-200 rounded-full mix-blend-multiply filter blur-xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center animate-fade-in">
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-10">
            <span className="text-gray-900 text-5xl md:text-6xl">
              Komunitas Belajar dan Rumah Kedua Remaja
            </span>
            <br />
            <span className="text-gradient">Sehat, Positif dan Berprestasi</span>
          </h1>

          {/* Tombol Tengah */}
          <div className="flex justify-center">
            <Button
              size="lg"
              className="gradient-teal text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg"
            >
              <a
                href="#contact"
                className="flex items-center gap-2"
              >
                Daftar Sc
                <ArrowRight className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
