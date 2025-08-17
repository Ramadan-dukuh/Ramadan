import { ChevronDown } from 'lucide-react';

const Hero = ({ scrollToSection }) => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-[#212A3D] to-[#212A3D]/90 text-[#EFF5E4] flex items-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#EFF5E4] rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-[#EFF5E4] rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-[#EFF5E4] rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>
      <div className="container mx-auto px-6 z-10">
        <div className="max-w-4xl">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-[#EFF5E4] to-[#EFF5E4]/70 bg-clip-text text-transparent animate-pulse">
                Rizki Ramadan
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-[#EFF5E4]/80 max-w-2xl">
              Passionate Software Engineering student creating amazing web experiences with modern technologies
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="bg-[#EFF5E4] text-[#212A3D] px-8 py-4 rounded-lg font-semibold hover:bg-[#EFF5E4]/90 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border-2 border-[#EFF5E4] text-[#EFF5E4] px-8 py-4 rounded-lg font-semibold hover:bg-[#EFF5E4] hover:text-[#212A3D] transform hover:scale-105 transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-[#EFF5E4]" />
      </div>
    </section>
  );
};

export default Hero;