import React from 'react';
import { BookOpen, ClipboardList, Music } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const Services: React.FC = () => {
  const services = [
    {
      icon: BookOpen,
      title: "Kelas Reguler",
      description:
        "Materi pembelajaran untuk mata pelajaran umum seperti Matematika, Fisika, Kimia, dan Biologi.",
      features: [
        "Dibuka untuk jenjang SD, SMP, dan SMA",
        "Pendekatan belajar interaktif dan menyenangkan",
        "Didampingi mentor berpengalaman",
      ],
    },
    {
      icon: ClipboardList,
      title: "Kelas Intensif",
      description:
        "Kelas khusus untuk persiapan ujian nasional bagi siswa kelas 3 SMP dan SMA.",
      features: [
        "Fokus pada strategi menjawab soal",
        "Latihan soal intensif",
        "Pendampingan ujian akhir & try out",
      ],
    },
    {
      icon: Music,
      title: "Ekstrakurikuler",
      description:
        "Pengembangan bakat dan hobi melalui kegiatan kreatif dan fisik.",
      features: [
        "Olahraga: basket, futsal, badminton",
        "Seni: keyboard, gitar, memasak",
        "Bahasa & teknologi: Inggris, Mandarin, komputer",
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Kelas Reguler dan Ekstrakurikuler
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Study Center menyediakan berbagai jenis kelas untuk mendukung
            pendidikan dan pengembangan remaja secara menyeluruh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rangka-green-100 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-rangka-green-300" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  {service.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-rangka-green-300 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
