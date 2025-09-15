  import React, { useState } from 'react';
  import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';

  const Testimonials: React.FC = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    
    const testimonials = [
      {
        name: "Diana Putri",
        rating: 5,
        date: "15 November 2023",
        review:
          "Bunga yang saya pesan untuk anniversary pernikahan saya sangat indah dan segar! Suami saya langsung terpesona. Pengiriman juga tepat waktu. Terima kasih Celestial!",
        bouquet: "Bouquet Mawar Merah Premium",
        image: "/images/customer1.jpg"
      },
      {
        name: "Budi Santoso",
        rating: 5,
        date: "22 November 2023",
        review:
          "Pesanan bunga untuk acara kantor saya datang tepat waktu dan dalam kondisi sempurna. Rekan-rekan kantor semua memuji pilihan bunganya. Highly recommended!",
        bouquet: "Rangkaian Orchid Elegance",
        image: "/images/customer2.jpg"
      },
      {
        name: "Sarah Wijaya",
        rating: 4,
        date: "5 Desember 2023",
        review:
          "Pelayanan customer service-nya sangat ramah dan membantu saya memilih rangkaian bunga yang tepat untuk ibu saya. Bunganya masih segar setelah 5 hari!",
        bouquet: "Mixed Spring Blooms",
        image: "/images/customer3.jpg"
      },
      {
        name: "Ahmad Rizky",
        rating: 5,
        date: "12 Desember 2023",
        review:
          "Pertama kali pesan bunga online dan hasilnya beyond expectations! Kemasannya rapi sekali, bunganya segar, dan harganya sangat reasonable untuk kualitas segini.",
        bouquet: "Sunflower Happiness Bouquet",
        image: "/images/customer4.jpg"
      },
      {
        name: "Maya Sari",
        rating: 5,
        date: "20 Desember 2023",
        review:
          "Sudah beberapa kali order dari Celestial Blooms dan selalu puas. Bunga selalu fresh, packaging elegant, dan selalu sesuai dengan yang di foto. Toko bunga terbaik!",
        bouquet: "Lily White Dream",
        image: "/images/customer5.jpg"
      }
    ];

    const nextTestimonial = () => {
      setCurrentTestimonial((prev) => 
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    };

    const prevTestimonial = () => {
      setCurrentTestimonial((prev) => 
        prev === 0 ? testimonials.length - 1 : prev - 1
      );
    };

    return (
      <section id="testimonials" className="py-20 bg-gradient-to-br from-pink-50 to-pink-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Kata Pelanggan Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dengarkan pengalaman langsung dari pelanggan yang telah mempercayai Celestial Blooms untuk momen spesial mereka.
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-12 bg-white rounded-full p-3 shadow-lg z-10 hover:bg-pink-50 transition-colors hidden md:block"
              aria-label="Testimonial sebelumnya"
            >
              <ChevronLeft className="h-6 w-6 text-pink-600" />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-12 bg-white rounded-full p-3 shadow-lg z-10 hover:bg-pink-50 transition-colors hidden md:block"
              aria-label="Testimonial selanjutnya"
            >
              <ChevronRight className="h-6 w-6 text-pink-600" />
            </button>

            {/* Testimonial Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg relative">
              <div className="absolute top-6 right-6 text-pink-200 opacity-20">
                <Quote className="h-16 w-16" />
              </div>
              
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-lg">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < testimonials[currentTestimonial].rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {testimonials[currentTestimonial].name}
                </CardTitle>
                
                <CardDescription className="text-gray-600">
                  {testimonials[currentTestimonial].date}
                </CardDescription>

                <div className="mt-2 inline-block bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm">
                  {testimonials[currentTestimonial].bouquet}
                </div>
              </CardHeader>

              <CardContent className="pt-0 text-center">
                <p className="text-gray-700 text-lg italic leading-relaxed">
                  "{testimonials[currentTestimonial].review}"
                </p>
              </CardContent>
            </Card>

            {/* Mobile Navigation */}
            <div className="flex justify-center mt-8 space-x-4 md:hidden">
              <button
                onClick={prevTestimonial}
                className="bg-white rounded-full p-2 shadow-md hover:bg-pink-50 transition-colors"
                aria-label="Testimonial sebelumnya"
              >
                <ChevronLeft className="h-5 w-5 text-pink-600" />
              </button>
              
              <button
                onClick={nextTestimonial}
                className="bg-white rounded-full p-2 shadow-md hover:bg-pink-50 transition-colors"
                aria-label="Testimonial selanjutnya"
              >
                <ChevronRight className="h-5 w-5 text-pink-600" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex justify-center mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`h-2 rounded-full mx-1 transition-all duration-300 ${
                    index === currentTestimonial ? 'w-6 bg-pink-600' : 'w-2 bg-pink-300'
                  }`}
                  aria-label={`Lihat testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">500+</div>
              <div className="text-gray-600">Pelanggan Bahagia</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">4.9/5</div>
              <div className="text-gray-600">Rating Rata-rata</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">98%</div>
              <div className="text-gray-600">Kepuasan Pelanggan</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-sm">
              <div className="text-3xl md:text-4xl font-bold text-pink-600 mb-2">1000+</div>
              <div className="text-gray-600">Buket Terjual</div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  export default Testimonials;