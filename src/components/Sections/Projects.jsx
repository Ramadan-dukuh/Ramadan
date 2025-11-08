import { Github, ExternalLink } from 'lucide-react';

const Projects = ({ projectsRef }) => {
  const projects = [
    {
      title: "Kidding",
      description:
        "Kidding adalah website yang saya buat untuk menjual jasa saya dalam membuat website",
      image: "/image2.png",
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/Ramadan-dukuh/Kidding.git",
      demo: "https://kidding.vercel.app/",
    },
    {
      title: "Guest Book",
      description: "Aplikasi buku tamu untuk mencatat pengunjung dan laporan",
      image: "/image3.png",
      tech: ["Chart", "PHP", "Mysql"],
      github: "https://github.com/Ramadan-dukuh/BukuTamu.git",
      demo: "https://bukutamu.infinityfreeapp.com/",
    },
    {
      title: "WaterDrill",
      description:
        "Landing Page untuk layanan jasa Bor Air yang ada di Jakarta Timur",
      image: "/image1.png",
      tech: ["Parallax"],
      github: "https://github.com/Ramadan-dukuh/BorAir.git",
      demo: "https://bor-air.vercel.app/",
    },
    {
      title: "BunBelieveIt",
      description: "Landing Page untuk Produk Roti UMKM Lokal untuk keperluan lomba",
      image: "/image4.png",
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/Vlysianna/BunBelieveIt.git",
      demo: "https://bun-believe-it.vercel.app/",
    },
    {
      title: "Incultura",
      description: "Landing Page yang berisikan mengenai budaya Indonesia serta games yang menarik untuk keperluan lomba",
      image: "/image5.png",
      tech: ["Next.js", "Tailwind CSS"],
      github: "https://github.com/Vlysianna/incultura.git"
    }
  ];

  return (
    <section ref={projectsRef} id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-[#212A3D] mx-auto mb-8"></div>
          <p className="text-xl max-w-2xl mx-auto">
            Some projects I've worked on with passion and dedication
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#212A3D]/0 hover:bg-[#212A3D]/20 transition-all duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-[#212A3D]/10 text-[#212A3D] rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  <a
                    href={project.github}
                    className="flex items-center text-[#212A3D] hover:text-[#212A3D]/70 transition-colors duration-300"
                  >
                    <Github className="w-5 h-5 mr-1" />
                    Code
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center text-[#212A3D] hover:text-[#212A3D]/70 transition-colors duration-300"
                  >
                    <ExternalLink className="w-5 h-5 mr-1" />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;