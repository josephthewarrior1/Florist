import React from 'react';
import { Heart, Target, Users } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: "Visi",
      description:
        "Menjadikan Study Center sebagai rumah kedua dimana setiap remaja bisa mendapatkan sebuah komunitas yang sehat di luar rumah.",
    },
    {
      icon: Target,
      title: "Misi",
      description:
        "Membentuk sebuah komunitas remaja yang sehat, positif, dan prestasi (berkaitan dengan pendidikan, karakter, dan ketaatan kepada Tuhan).",
    },
    {
      icon: Users,
      title: "Nilai Kami",
      description: "Pendidikan, Karakter, dan Ketaatan kepada Tuhan.",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-br from-rangka-teal-900 to-rangka-green-800 text-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Study Center
            </h2>
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
            Study Center adalah wadah non-profit di bawah Yayasan Bejana Mulia yang membina generasi muda dalam pendidikan, karakter, dan ketaatan kepada Tuhan — agar masa muda mereka diisi hal positif dan berdampak bagi sesama.
            </p>

            <div className="space-y-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="flex items-start space-x-4"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center">
                    <value.icon className="h-6 w-6 text-rangka-green-300" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-200">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-rangka-green-400 rounded-2xl p-6 text-center text-rangka-green-900 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="text-2xl font-bold mb-2">Remaja</div>
                  <div className="text-lg">Karakter & Ketaatan</div>
                </div>
                <div className="bg-white rounded-2xl p-6 text-center text-gray-900 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                  <div className="text-2xl font-bold mb-2">Pendidikan</div>
                  <div className="text-lg">Kesempatan & Prestasi</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-rangka-green-300 rounded-2xl p-6 text-center text-rangka-green-900 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="text-2xl font-bold mb-2">Komunitas</div>
                  <div className="text-lg">Sehat & Positif</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
