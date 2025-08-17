import { Mail, Github, Instagram } from 'lucide-react';

const Contact = ({ contactRef, formData, handleInputChange, handleSubmit }) => {
  return (
    <section ref={contactRef} id="contact" className="py-20 bg-[#212A3D] text-[#EFF5E4]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Get In Touch</h2>
          <div className="w-20 h-1 bg-[#EFF5E4] mx-auto mb-8"></div>
          <p className="text-xl max-w-2xl mx-auto">
            Let's collaborate to create something amazing together
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
              <p className="text-[#EFF5E4]/80 mb-8">
                I'm always open to discussing new projects, collaboration opportunities, or just sharing ideas about the latest technologies.
              </p>
            </div>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Mail className="w-6 h-6" />
                <div>
                  <p className="font-medium">Email</p>
                  <a href="mailto:ramadan260906@gmail.com" className="text-[#EFF5E4]/80 hover:text-[#EFF5E4] transition-colors">ramadan260906@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Github className="w-6 h-6" />
                <div>
                  <p className="font-medium">GitHub</p>
                  <a href="https://github.com/Ramadan-dukuh" target="_blank" rel="noopener noreferrer" className="text-[#EFF5E4]/80 hover:text-[#EFF5E4] transition-colors">Ramadan-dukuh</a>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Instagram className="w-6 h-6" />
                <div>
                  <p className="font-medium">Instagram</p>
                  <a href="https://instagram.com/rmdhn.exe" target="_blank" rel="noopener noreferrer" className="text-[#EFF5E4]/80 hover:text-[#EFF5E4] transition-colors">@rmdhn.exe</a>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#EFF5E4]/10 backdrop-blur-sm rounded-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#EFF5E4]/20 border border-[#EFF5E4]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EFF5E4] focus:border-transparent text-[#EFF5E4] placeholder-[#EFF5E4]/60"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-[#EFF5E4]/20 border border-[#EFF5E4]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EFF5E4] focus:border-transparent text-[#EFF5E4] placeholder-[#EFF5E4]/60"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  className="w-full px-4 py-3 bg-[#EFF5E4]/20 border border-[#EFF5E4]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#EFF5E4] focus:border-transparent text-[#EFF5E4] placeholder-[#EFF5E4]/60 resize-none"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#EFF5E4] text-[#212A3D] px-8 py-4 rounded-lg font-semibold hover:bg-[#EFF5E4]/90 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;