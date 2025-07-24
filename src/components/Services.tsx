
import React from 'react';
import { Building2, Home, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Services: React.FC = () => {
  const services = [
    {
      icon: Building2,
      title: "On-Site Physiotherapy",
      description: "Personalized physiotherapy in our thoughtfully designed space.",
      features: ["Personalized, private sessions", "Detailed movement assessments", "Clear tracking of your progress"],
      color: "rangka-teal"
    },
    {
      icon: Home,
      title: "At Home Physiotherapy",
      description: "Expert physiotherapy in your comfort zone, tailored to your schedule and lifestyle.",
      features: ["Flexible home visits", "Tailored care, same clinical excellence", "Perfect for busy lifestyles and comfortable recovery"],
      color: "rangka-teal"
    },
    {
      icon: Users,
      title: "Pilates",
      description: "Mindful movement classes designed for everyone—no pressure, just progress.",
      features: ["Small groups or private sessions", "Core strength and mindful stretching", "Warm, supportive community"],
      color: "rangka-teal"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Wellness that moves with you
          </h2>
          {/* <h3>(and shoulders, and knees too!)</h3> */}
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Rangka offers personalized rituals of movement and mindfulness through Physiotherapy and Pilates. 
          <br></br><br></br>
          Whether at our space, in your own home, rolling out to our classes, every service helps you feel more connected to your body: younger, leaner, and stronger.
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
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-${service.color}-100 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`h-8 w-8 text-${service.color}-600`} />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <div className={`w-2 h-2 bg-${service.color}-500 rounded-full mr-3`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full bg-${service.color}-600 hover:bg-${service.color}-700 text-white transition-colors duration-300`}
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
