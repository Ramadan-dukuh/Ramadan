import { Github, ExternalLink } from 'lucide-react';

const Projects = ({ projectsRef }) => {
  const projects = [
    {
      title: "Kidding",
      description:
        "Website penyedia layanan pembuatan website modern dan responsif.",
      image: "/project/image2.png", // Gambar lokal
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/Ramadan-dukuh/Kidding.git",
      demo: "https://kidding.vercel.app/",
    },
    {
      title: "Who Is Impostor Game",
      description:
        "Game interaktif tebak 'Impostor' yang seru untuk dimainkan bersama teman-teman secara langsung.",
      demo: "https://who-is-impostor-game.vercel.app/",
      image: "/project/impostor.png",
      tech: ["React", "Tailwind CSS", "Game Logic"],
      github: "",
    },
    {
      title: "Birthday Surprise Web",
      description:
        "Website ucapan ulang tahun interaktif dengan tampilan menarik dan elemen kejutan.",
      demo: "https://birthday.mastahdigitalteknologi.co.id/", // Otomatis generate screenshot dari URL ini
      tech: ["React", "Tailwind CSS", "Interactive UI"],
      github: "",
    },
    {
      title: "Toko Husin AI",
      description:
        "Platform dashboard customer service dan evaluasi AI bot untuk operasional UMKM multi-marketplace.",
      demo: "https://compare-unj.vercel.app/",
      image: "/project/image6.png",
      tech: ["Next.js", "Tailwind CSS", "AI Assistant"],
      github: "",
    },
    {
      title: "Guest Book",
      description: "Aplikasi buku tamu digital untuk mencatat pengunjung dan rekap laporan.",
      image: "/project/image3.png",
      tech: ["Chart.js", "PHP", "MySQL"],
      github: "https://github.com/Ramadan-dukuh/BukuTamu.git",
      demo: "https://bukutamu.infinityfreeapp.com/",
    },
    {
      title: "WaterDrill",
      description:
        "Landing page modern untuk layanan jasa bor air profesional di daerah Jakarta Timur.",
      image: "/project/image1.png",
      tech: ["HTML/CSS", "JavaScript", "Parallax"],
      github: "https://github.com/Ramadan-dukuh/BorAir.git",
      demo: "https://bor-air.vercel.app/",
    },
    {
      title: "BunBelieveIt",
      description: "Landing page produk roti UMKM lokal yang dibuat untuk keperluan kompetisi.",
      image: "/project/image4.png",
      tech: ["React", "Tailwind CSS"],
      github: "https://github.com/Vlysianna/BunBelieveIt.git",
      demo: "https://bun-believe-it.vercel.app/",
    },
    {
      title: "Incultura",
      description: "Platform edukasi kebudayaan Indonesia interaktif yang dilengkapi dengan mini-games.",
      image: "/project/image5.png",
      tech: ["Next.js", "Tailwind CSS"],
      github: "https://github.com/Vlysianna/incultura.git",
      demo: "",
    }
  ];

  // Helper Function: Ambil gambar dari properti image, jika kosong pakai Screenshot API
  const getProjectImage = (project) => {
    if (project.image) {
      return project.image;
    }
    if (project.demo) {
      // Menggunakan Microlink API gratis untuk mengambil screenshot otomatis halaman web
      return `https://api.microlink.io/?url=${encodeURIComponent(project.demo)}&screenshot=true&meta=false&embed=screenshot.url`;
    }
    // Fallback jika tidak ada gambar maupun link demo
    return "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60";
  };

  return (
    <section ref={projectsRef} id="projects" className="py-20 bg-gray-50/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <div className="w-20 h-1 bg-[#212A3D] mx-auto mb-8"></div>
          <p className="text-xl max-w-2xl mx-auto text-gray-600">
            Some projects I've worked on with passion and dedication
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex flex-col justify-between"
            >
              <div>
                <div className="relative overflow-hidden bg-gray-100">
                  <img
                    src={getProjectImage(project)}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-48 object-cover object-top transition-transform duration-300 hover:scale-110"
                    onError={(e) => {
                      // Fallback jika API screenshot lambat/gagal
                      e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60";
                    }}
                  />
                  <div className="absolute inset-0 bg-[#212A3D]/0 hover:bg-[#212A3D]/20 transition-all duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-[#212A3D]">{project.title}</h3>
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
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-6 pb-6 pt-0 flex space-x-4 border-t border-gray-100 mt-auto">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-[#212A3D] hover:text-[#212A3D]/70 transition-colors duration-300 pt-4 text-sm font-semibold"
                  >
                    <Github className="w-4 h-4 mr-1.5" />
                    Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-[#212A3D] hover:text-[#212A3D]/70 transition-colors duration-300 pt-4 text-sm font-semibold"
                  >
                    <ExternalLink className="w-4 h-4 mr-1.5" />
                    Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;