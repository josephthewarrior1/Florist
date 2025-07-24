
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

const leanText = {
  fontWeight: '290'
} as const;

const strongText = {
  fontWeight: '800'
} as const;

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
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="text-gray-900 text-5xl md:text-6xl">WE’LL GET YOUR BACK STARTING</span>
            <br />
            <span className="text-gradient">SEPTEMBER 2025</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto leading-relaxed">
          Your body wasn’t built to ache, creak, or feel stuck. It is meant to help you get better: younger, <span style={leanText}>leaner</span>, <span style={strongText}>stronger</span>. <br></br><br></br>
          {/* Whether it’s that nagging tension from your 9-to-5, post-workout stiffness, or simply feeling off-balance, at Rangka, we help you reclaim the movement your body deserves: Gently, purposefully, and personally.<br></br><br></br> */}
          Move without limits again. It’s your body’s natural right.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
           <Button 
              size="lg" 
              className="gradient-teal text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg"
            >
              <a href='https://id.jobstreet.com/id/job/85571330?ref=search-standalone&type=standard&origin=showNewTab#sol=b5b088d20329b7fbd0f170d1b6803842310ea3d9'>We are hiring Physiotherapist,</a>
              {/* Rediscover Your Movement */}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button 
              size="lg" 
              className="gradient-teal text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg"
            >
               <a href='https://id.jobstreet.com/job/85948522?ref=hirer-jobs-list'>also Pilates Instructor!</a>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            {/* <Button 
              size="lg" 
              className="gradient-teal text-white hover:opacity-90 transition-all duration-300 transform hover:scale-105 px-8 py-4 text-lg"
            >
              Rediscover Your Movement
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button> */}

            
            
            {/* <Button 
              variant="outline" 
              size="lg"
              className="border-rangka-teal-300 text-rangka-teal-700 hover:bg-rangka-teal-50 px-8 py-4 text-lg"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch How We Work
            </Button> */}
          </div>

          {/* Trust Indicators */}
          {/* <div className="grid grid-cols-3 gap-8 max-w-md mx-auto text-center">
            <div>
              <div className="text-2xl font-bold text-rangka-teal-600">500+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-rangka-teal-600">98%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-rangka-teal-600">5★</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
