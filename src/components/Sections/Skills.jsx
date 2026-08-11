 import { Code, Palette, Database, Globe } from 'lucide-react';

const Skills = ({ skillsRef }) => {
  const skills = [
    { name: 'HTML5', icon: <Code className="w-8 h-8" /> },
    { name: 'CSS3', icon: <Palette className="w-8 h-8" /> },
    { name: 'JavaScript', icon: <Code className="w-8 h-8" /> },
    { name: 'PHP', icon: <Database className="w-8 h-8" /> },
    { name: 'MySQL', icon: <Database className="w-8 h-8" /> },
    { name: 'Git', icon: <Code className="w-8 h-8" /> },
    { name: 'React', icon: <Globe className="w-8 h-8" /> },
    { name: 'Laravel', icon: <Database className="w-8 h-8" /> }
  ];

  return (
    <section ref={skillsRef} id="skills" className="py-20 bg-[#212A3D] text-[#EFF5E4]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-[#EFF5E4] mx-auto mb-8"></div>
          <p className="text-xl max-w-2xl mx-auto">
            Technologies and tools I use to create amazing digital experiences
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#EFF5E4]/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-[#EFF5E4]/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
            >
              <div className="text-[#EFF5E4] mb-4 flex justify-center">
                {skill.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;