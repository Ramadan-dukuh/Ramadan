import { Mail, Github, Instagram, Linkedin } from "lucide-react";

const Contact = ({ contactRef }) => {
  return (
    <section
      ref={contactRef}
      id="contact"
      className="py-20 bg-[#212A3D] text-[#EFF5E4]"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          <div className="w-20 h-1 bg-[#EFF5E4] mx-auto mb-8"></div>
          <p className="text-xl max-w-2xl mx-auto">
            Let's collaborate to create something amazing together
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#EFF5E4]/10 backdrop-blur-sm rounded-xl p-12">
            <div className="text-center mb-12">
              <p className="text-xl text-[#EFF5E4]/80">
                I'm always open to discussing new projects, collaboration
                opportunities, or just sharing ideas about the latest
                technologies.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <a
                href="mailto:ramadan260906@gmail.com"
                className="flex items-center space-x-4 p-6 bg-[#EFF5E4]/10 rounded-lg hover:bg-[#EFF5E4]/20 transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="w-8 h-8" />
                <div>
                  <p className="font-semibold text-lg">Email</p>
                  <p className="text-[#EFF5E4]/80">ramadan260906@gmail.com</p>
                </div>
              </a>
              <a
                href="https://github.com/Ramadan-dukuh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-6 bg-[#EFF5E4]/10 rounded-lg hover:bg-[#EFF5E4]/20 transition-all duration-300 transform hover:scale-105"
              >
                <Github className="w-8 h-8" />
                <div>
                  <p className="font-semibold text-lg">GitHub</p>
                  <p className="text-[#EFF5E4]/80">Ramadan-dukuh</p>
                </div>
              </a>
              <a
                href="https://instagram.com/rmdhn.exe"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-6 bg-[#EFF5E4]/10 rounded-lg hover:bg-[#EFF5E4]/20 transition-all duration-300 transform hover:scale-105"
              >
                <Instagram className="w-8 h-8" />
                <div>
                  <p className="font-semibold text-lg">Instagram</p>
                  <p className="text-[#EFF5E4]/80">@rmdhn.exe</p>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/in/muhamad-rizki-ramadan-a83117289/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-6 bg-[#EFF5E4]/10 rounded-lg hover:bg-[#EFF5E4]/20 transition-all duration-300 transform hover:scale-105"
              >
                <Linkedin className="w-8 h-8" />
                <div>
                  <p className="font-semibold text-lg">LinkedIn</p>
                  <p className="text-[#EFF5E4]/80">Muhamad Rizki Ramadan</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
