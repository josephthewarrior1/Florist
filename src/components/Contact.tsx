
import React from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: "+1 (555) 123-4567",
      action: "Call us"
    },
    {
      icon: Mail,
      title: "Email",
      details: "hello@rangka.com",
      action: "Send email"
    },
    {
      icon: MapPin,
      title: "Location",
      details: "123 Wellness Street, Health City",
      action: "Get directions"
    },
    {
      icon: Clock,
      title: "Hours",
      details: "Mon-Fri: 7AM-8PM, Sat: 8AM-6PM",
      action: "View schedule"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Ready to Feel Better?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            You focus on the jump, we'll handle the rest. Get in touch to start your wellness journey.
          </p>
        </div>

        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <Card 
              key={info.title} 
              className="text-center hover:shadow-lg transition-shadow duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-rangka-teal-100 rounded-lg mb-4">
                  <info.icon className="h-6 w-6 text-rangka-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-gray-600 mb-3">{info.details}</p>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="border-rangka-teal-300 text-rangka-teal-700 hover:bg-rangka-teal-50"
                >
                  {info.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div> */}

        {/* <div className="text-center">
          <Button 
            size="lg" 
            className="gradient-teal text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 px-12 py-4 text-lg"
          >
            Book Your First Session
          </Button>
          <p className="text-gray-600 mt-4">Free consultation for new clients</p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to start your wellness journey? Contact us to book a consultation 
            or learn more about our services.
          </p>
        </div> */}
        
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            {/* <h3 className="text-2xl font-semibold text-gray-900 mb-8">Contact Information</h3> */}
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Address</h4>
                  <p className="text-gray-600">Ruko Hampton Avenue<br />Jalan Hampton Boulevard H11<br/>Gading Serpong, Tangerang, Banten 15334</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Phone</h4>
                  <p className="text-gray-600">(+62) 813 8379 8649</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Mail className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600">movewithrangka@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Opening Hours</h4>
                  <p className="text-gray-600">
                    <b>Physio</b> Mon - Sun: 9 AM - 9 PM<br />
                    <b>Pilates</b> Mon - Sun: 6 AM - 9 PM<br />
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            {/* <h3 className="text-2xl font-semibold text-gray-900 mb-8">Send us a Message</h3> */}
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" type="text" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" type="text" className="mt-1" />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" className="mt-1" />
              </div>
              
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={4} className="mt-1" />
              </div>
              
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Send us Messages!
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>

    
  );
};

export default Contact;
