import { Code } from 'lucide-react';

const About = ({ aboutRef }) => {
  return (
    <section ref={aboutRef} id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-[#212A3D] mx-auto mb-8"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg leading-relaxed">
                Hello! I'm Muhamad Rizki Ramadan, a passionate Software Engineering student (RPL) in my second year at SMK.
              </p>
              <p className="text-lg leading-relaxed">
                I enjoy exploring the world of web development — turning ideas into responsive, user-friendly websites using clean and modern code. I'm constantly learning and improving, with a strong interest in front-end design and interactive experiences.
              </p>
              <div className="pt-4">
                <h3 className="text-xl font-semibold mb-4">What I Do</h3>
                <ul className="space-y-2">
                  <li className="flex items-center"><span className="w-2 h-2 bg-[#212A3D] rounded-full mr-3"></span>Web Development</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-[#212A3D] rounded-full mr-3"></span>UI/UX Design</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-[#212A3D] rounded-full mr-3"></span>Responsive Design</li>
                  <li className="flex items-center"><span className="w-2 h-2 bg-[#212A3D] rounded-full mr-3"></span>Frontend Development</li>
                </ul>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#212A3D] to-[#212A3D]/80 rounded-2xl p-8 text-[#EFF5E4] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-[#EFF5E4] rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Code className="w-16 h-16 text-[#212A3D]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">2+ Years</h3>
                  <p>Learning Experience</p>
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