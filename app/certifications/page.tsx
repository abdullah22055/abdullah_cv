// app/certifications/page.tsx (or components/Certifications.tsx) - FIXED
"use client";

import React, { useState } from "react";

interface Certification {
  title: string;
  issuer: string;
  image: string;
  description?: string;
}

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const certs: Certification[] = [
    {
      title:
        "eWPTX - eLearnSecurity Web Application Penetration Tester eXtreme",
      issuer: "eLearnSecurity",
      image: "/certificates/eWPTX.jpeg",
      description:
        "Advanced web application Pentesting certification covering complex exploitation techniques, OWASP Top 10, API testing, and modern web vulnerabilities.",
    },
    {
      title: "eJPT - eLearnSecurity Junior Penetration Tester",
      issuer: "eLearnSecurity",
      image: "/certificates/eJPT.jpeg",
      description:
        "Practical penetration testing certification demonstrating skills in network, host-based and web application pentesting and vulnerability assessment.",
    },
    {
      title: "Cyber Security",
      issuer: "Boston Institute of Analytics",
      image: "/certificates/Bia CS.jpeg",
      description:
        "Hands-on Ethical Hacking bootcamp covering common Windows CVE exploits, portswigger labs, and understanding security architecture.",
    },
    {
      title: "Ethical Hacking",
      issuer: "Boston Institute of Analytics",
      image: "/certificates/Bia EH.jpeg",
      description:
        "Hands-on Ethical Hacking bootcamp covering common Windows CVE exploits, portswigger labs, and understanding security architecture.",
    },
    {
      title: "Google Cyber Security",
      issuer: "Google",
      image: "/certificates/Google CS.jpeg",
      description:
        "Professional certificate focused on Python, Linux, and SQL for security analysts.",
    },
    {
      title: "Softec CTF",
      issuer: "Softec",
      image: "/certificates/Softec CSC.jpeg",
      description:
        "Competitive capture-the-flag participant focusing on cryptography and web exploitation.",
    },
    {
      title: "AirTech CTF",
      issuer: "AirTech",
      image: "/certificates/AirTech CTF.jpeg",
      description:
        "Awarded for technical proficiency in binary analysis and network forensics.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 py-10 px-6 font-mono">
      {/* --- HEADER - NOW MATCHES OTHER PAGES --- */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-8 w-1 bg-lime-500" />
          <h1 className="text-4xl font-bold tracking-tighter uppercase text-black">
            My Certifications
          </h1>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed font-mono pl-4">
          Professional validations and competitive achievements.
        </p>
      </section>

      {/* --- CERTIFICATIONS LIST - IMPROVED HEADER --- */}
      <section>
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em]">
            Professional Certifications
          </h2>
          <div className="h-px flex-1 bg-zinc-100" />
        </div>

        <div className="space-y-10">
          {certs.map((cert) => (
            <div
              key={cert.title}
              onClick={() => setSelectedCert(cert)}
              className="group cursor-pointer border-l border-gray-200 pl-5 hover:border-lime-500 transition-colors"
            >
              <div className="mb-3">
                <p className="text-[10px] text-lime-600 font-bold uppercase tracking-tighter">
                  {cert.issuer}
                </p>
                <h3 className="text-xl font-bold text-black group-hover:text-lime-600 transition-colors leading-tight">
                  {cert.title}
                </h3>
              </div>

              <div className="flex flex-col md:flex-row gap-5 items-start">
                <div className="w-full md:w-1/3 overflow-hidden bg-gray-50 border border-gray-100 rounded-sm">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-32 md:h-40 object-cover md:object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="w-full md:w-2/3">
                  <p className="text-sm text-gray-600 leading-relaxed font-mono">
                    {cert.description || "No description provided."}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CERTIFICATE ZOOM MODAL --- */}
      {selectedCert && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedCert(null)}
        >
          <button className="fixed top-8 right-8 text-white hover:text-lime-400 font-bold uppercase tracking-widest text-xs font-mono">
            [ Close ]
          </button>
          <div
            className="bg-white p-1 max-w-4xl max-h-[85vh] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedCert.image}
              alt={selectedCert.title}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
