import React from 'react';
import { GraduationCap, Briefcase, Trophy, Award } from 'lucide-react';

const Experience = ({ experienceRef }) => {
  const experiences = [
    {
      type: "Internship",
      title: "IT Department Intern",
      organization: "Rahmah Travel",
      period: "5 January - 5 July 2026",
      description:
        "Assisted in maintaining and developing internal IT systems, managing digital assets, and supporting web-based application functionality for travel operations.",
      icon: <Briefcase className="w-6 h-6 text-blue-400" />,
      badgeColor: "bg-blue-500/20 text-blue-300 border-blue-400/30",
    },
    {
      type: "Certification",
      title: "Competency Certification (Sertifikasi Kompetensi)",
      organization: "National Board for Professional Certification (BNSP / School)",
      period: "2026",
      description:
        "Officially certified in Software Engineering competencies, validating practical skills in software development, database design, and programming fundamentals.",
      icon: <Award className="w-6 h-6 text-emerald-400" />,
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
    },
    {
      type: "Achievement",
      title: "2nd Winner - AWS x Sagasitas Competition",
      organization: "Amazon Web Services (AWS) x Sagasitas",
      period: "2024",
      description:
        "Secured 2nd place in a national-level cloud technology and software competition, demonstrating expertise in cloud infrastructure and modern web solution deployment.",
      icon: <Trophy className="w-6 h-6 text-yellow-400" />,
      badgeColor: "bg-yellow-500/20 text-yellow-300 border-yellow-400/30",
    },
    {
      type: "Education",
      title: "Software Engineering Graduate",
      organization: "SMKN 24 Jakarta",
      period: "2021 - 2024",
      description:
        "Completed a 3-year vocational program specializing in Software Engineering (RPL). Built a strong foundation in algorithm design, database management, and full-stack web development.",
      icon: <GraduationCap className="w-6 h-6 text-purple-400" />,
      badgeColor: "bg-purple-500/20 text-purple-300 border-purple-400/30",
    },
  ];

  return (
    <section ref={experienceRef} id="experience" className="py-20 bg-[#212A3D] text-white">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Experience & Achievements
          </h2>
          <div className="w-20 h-1 bg-sky-400 mx-auto mb-8"></div>
          <p className="text-xl max-w-2xl mx-auto text-gray-300">
            A summary of my educational background, professional experience, and key accomplishments.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative">
          {/* Central Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gray-700"></div>

          <div className="space-y-12">
            {experiences.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot Icon (Center on Desktop) */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#1b2232] border-2 border-sky-400 shadow-lg z-10">
                    {item.icon}
                  </div>

                  {/* Content Box */}
                  <div className="w-full md:w-1/2 px-0 md:px-8">
                    <div className="bg-[#2A354D] p-6 rounded-2xl border border-gray-700/60 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`px-3 py-1 text-xs font-semibold rounded-full border ${item.badgeColor}`}
                        >
                          {item.type}
                        </span>
                        <span className="text-sm font-medium text-gray-400">
                          {item.period}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm font-semibold text-sky-300 mb-3">
                        {item.organization}
                      </p>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;