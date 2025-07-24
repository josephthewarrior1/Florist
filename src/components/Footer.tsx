
import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const socialLinks = [
    // { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/movewithrangka/", label: "Instagram" },
    // { icon: Twitter, href: "#", label: "Twitter" },
    // { icon: Youtube, href: "#", label: "YouTube" }
  ];

  const footerLinks = {
    Services: ["On Store Physio", "At Home Physio", "Pilates", "Wellness Programs"],
    Company: ["About Us", "Our Team", "Contact"]
    // Company: ["About Us", "Our Team", "Careers", "Contact"]
    // Resources: ["Blog", "FAQs", "Testimonials", "Health Tips"],
    // Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Disclaimer"]
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            {/* <Logo variant="light" className="mb-4" /> */}
            <div className="flex items-center">
            <img 
              src="/logo/logo_rangka_4.png" 
              alt="Rangka Logo" 
              className="h-8 w-auto mb-4"
            />
          </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Helping you move freely, stay flexible, and feel great. 
              No more ouch, just pure wellness.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-rangka-teal-600 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-rangka-green-400 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        {/* <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Rangka. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0">
            Made with ❤️ for your wellness journey
          </p>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;
