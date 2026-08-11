import { Code } from "lucide-react";

const About = ({ aboutRef }) => {
  return (
    <section
      ref={aboutRef}
      id="about"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
            <div className="w-20 h-1 bg-[#212A3D] mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Section */}
            <div className="space-y-6 animate-fade-in">
              <p className="text-lg leading-relaxed text-gray-700">
                Hello! I'm{" "}
                <span className="font-semibold text-[#212A3D]">
                  Muhamad Rizki Ramadan
                </span>
                , a Computer Science student at Jakarta State University {""}
                <span className="font-semibold text-[#212A3D]">
                  (Universitas Negeri Jakarta).
                </span>
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                I am deeply passionate about modern web development and software
                engineering — transforming complex ideas into responsive,
                user-friendly applications using clean and efficient code. I'm
                continually learning and expanding my skills in front-end design
                and interactive web technologies.
              </p>

              <div className="pt-4">
                <h3 className="text-xl font-semibold mb-4 text-[#212A3D]">
                  What I Do
                </h3>
                <ul className="space-y-3">
                  {[
                    "Web Development",
                    "Software Engineering",
                    "UI/UX Design",
                    "Frontend Development",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center group">
                      <span className="w-2 h-2 bg-[#212A3D] rounded-full mr-3 group-hover:scale-150 transition-transform duration-300"></span>
                      <span className="group-hover:translate-x-2 transition-transform duration-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Image Frame Section */}
            <div className="relative h-[500px] flex items-center justify-center">
              {/* Soft Glow Background */}
              <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-[#212A3D]/20 rounded-full blur-2xl"></div>
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[#394867]/20 rounded-full blur-2xl"></div>

              {/* Main Frame */}
              <div className="relative w-80 h-80 bg-gradient-to-br from-[#212A3D] to-[#394867] rounded-3xl shadow-2xl">
                {/* Corner Accents */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-[#EFF5E4] rounded-tl-lg"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-[#EFF5E4] rounded-br-lg"></div>
              </div>

              {/* Floating Photo */}
              <div className="absolute top-0 w-80 h-110 transition-transform duration-300">
                <img
                  src="Rcoffe.png"
                  alt="Muhamad Rizki Ramadan"
                  className="w-full h-full object-cover rounded-4xl -translate-y-8 scale-102"
                />
              </div>

              {/* Code Icon Pattern */}
              <div className="absolute top-10 left-0 w-20 h-20 bg-[#EFF5E4] rounded-full shadow-xl flex items-center justify-center hover:rotate-12 transition-transform duration-300 z-10">
                <Code className="w-10 h-10 text-[#212A3D]" />
              </div>

              {/* Decorative Dots */}
              <div className="absolute top-8 -left-8 space-y-3">
                <div className="w-3 h-3 bg-[#212A3D] rounded-full"></div>
                <div className="w-3 h-3 bg-[#394867] rounded-full"></div>
                <div className="w-3 h-3 bg-[#212A3D] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;