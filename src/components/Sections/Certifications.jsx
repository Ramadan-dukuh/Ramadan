import React, { useState } from "react";
import { Award, ExternalLink, X } from "lucide-react";

const Certifications = ({ certsRef }) => {
  const [selectedImg, setSelectedImg] = useState(null);

  const certificates = [
    {
      title: "Award Certificate",
      issuer: "Amikom Purwokerto University",
      date: "2025",
      image: "https://media.licdn.com/dms/image/v2/D562DAQFNJXtg2bQ6Ag/profile-treasury-document-images_1280/B56ZtaHDahHYAU-/1/1766743368853?e=1787184000&v=beta&t=AZ11EyzHCFYAVKgs5CgsflouS2Qc9eOXouwyOOCVHQo", // Ganti dengan foto/scan sertifikatmu
      link: "https://www.linkedin.com/in/muhamadrizkiramadan/overlay/Certifications/1512149357/treasury/?profileId=ACoAAEX2YkMBGLgpucxLupKHDDq_oYbsEI-wv2w",
    },
    {
      title: "Certificate of Participation INCEPTION",
      issuer: "Himpunan Jurusan Teknik Informatika Universitas Trisakti",
      date: "2025",
      image: "https://media.licdn.com/dms/image/v2/D562DAQFBL0ARJa9T7w/profile-treasury-image-shrink_800_800/B56ZruA4reHYAY-/0/1764929803535?e=1787061600&v=beta&t=6_4-wN8t55f6JALzv5O_AnP20IwcaRHLS2idAnyVZTg",
      link: "https://www.linkedin.com/in/muhamadrizkiramadan/details/certifications/",
    },
    {
      title: "Certificate of Appreciation",
      issuer: "Enterprise Engineering Summit Universitas Indonesia (ENTERNS UI) 2026",
      date: "2025",
      image: "https://media.licdn.com/dms/image/v2/D562DAQH_QqMXmleYKg/profile-treasury-image-shrink_800_800/B56Zphx5nWJoAY-/0/1762577069091?e=1787061600&v=beta&t=sSo_LlqEHJzK_Q1WhHUDcuL7GQ2uCkolxKKsfotAh_Y",
      link: "https://www.linkedin.com/in/muhamadrizkiramadan/details/certifications/",
    },
    {
      title: "2nd Winner AWS Micro Influencer Competition",
      issuer: "Amazon Web Services (AWS)",
      date: "2024",
      image: "https://media.licdn.com/dms/image/v2/D562DAQF_9pX4e8AUcA/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1732854871335?e=1787061600&v=beta&t=iXME1qZKkdIlXJQznE22Kp_7cKQlZBiWkeDP5HwhUOI",
      link: "https://www.linkedin.com/in/muhamadrizkiramadan/details/certifications/",
    },
    {
      title: "Internship Certificate",
      issuer: "PT Rahmah Grup Internasional",
      date: "2026",
      image: "https://media.licdn.com/dms/image/v2/D562DAQGxitgMQ-bOfQ/profile-treasury-document-cover-images_1920/B56Z_w_RxwGcBE-/0/1786454548916?e=1787061600&v=beta&t=M_R1iXu_a8HdJGZD-0Y_HTMFbKmXjAl6lt6AWHO3SNc",
      link: "https://www.linkedin.com/in/muhamadrizkiramadan/details/certifications/",
    },
  ];

  // Duplikasi list agar pergerakan 'infinite loop' terlihat mulus tanpa putus
  const extendedCerts = [...certificates, ...certificates];

  return (
    <section ref={certsRef} id="certifications" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#212A3D]">
          Certifications & Credentials
        </h2>
        <div className="w-20 h-1 bg-[#212A3D] mx-auto mb-4"></div>
        <p className="text-gray-600 max-w-xl mx-auto">
          Official certifications and technical credentials I have earned over time.
        </p>
      </div>

      {/* Infinite Scroll Wrapper */}
      {/* Group Hover digunakan agar saat kursor di atas komponen, jalannya PAUSE */}
      <div className="relative w-full overflow-hidden group">
        <div className="flex space-x-6 w-max animate-marquee group-hover:[animation-play-state:paused]">
          {extendedCerts.map((cert, index) => (
            <div
              key={index}
              className="w-80 bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col justify-between cursor-pointer"
              onClick={() => setSelectedImg(cert.image)}
            >
              <div>
                <div className="relative h-44 rounded-xl overflow-hidden mb-4 bg-gray-100 group/img">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-[#212A3D]/30 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                    Click to Preview
                  </div>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#212A3D] bg-[#212A3D]/10 px-2.5 py-1 rounded-full">
                    {cert.date}
                  </span>
                  <Award className="w-5 h-5 text-[#212A3D]" />
                </div>

                <h3 className="font-bold text-lg text-[#212A3D] line-clamp-1 mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs text-gray-500 font-medium">{cert.issuer}</p>
              </div>

              {cert.link && cert.link !== "#" && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()} // Mencegah modal terbuka saat klik link
                  className="mt-4 inline-flex items-center text-xs font-bold text-[#212A3D] hover:underline"
                >
                  Verify Credential <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal Lightbox untuk Preview Gambar Sertifikat */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImg(null)}
        >
          <div className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl p-2">
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-4 right-4 p-2 bg-gray-900/80 text-white rounded-full hover:bg-black transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedImg}
              alt="Certificate Full View"
              className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;