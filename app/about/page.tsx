// app/about/page.tsx (or components/About.tsx)
"use client";

import React from "react";

interface ExperienceItemProps {
    title: string;
    company: string;
    date: string;
    bullets?: string[];
}

const ExperienceItem = ({ title, company, date, bullets }: ExperienceItemProps) => (
    <div className="mb-6">
        <h3 className="font-bold text-black font-mono">{title}</h3>
        <p className="text-sm text-zinc-600 mb-2 font-mono">
            {company} | {date}
        </p>
        {bullets && (
            <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside font-mono">
                {bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                ))}
            </ul>
        )}
    </div>
);

export default function About() {
    return (
        <div className="max-w-4xl mx-auto space-y-16 py-10 px-6 font-mono">
            {/* --- HERO SECTION --- */}
            <section>
                <h1 className="text-4xl font-bold mb-6 border-l-4 border-lime-500 pl-4 text-black">
                    About
                </h1>
                <div className="space-y-2 mb-6">
                    <p className="font-bold text-2xl text-black">ABDULLAH KHALID</p>
                    <p className="text-sm text-zinc-600">Lahore, Pakistan</p>
                    <p className="text-sm text-zinc-600">+92 302 0431805</p>
                    <p className="text-sm text-zinc-600">mabdullahbinkhalid04@gmail.com</p>
                    <div className="flex gap-4 text-sm">
                        <a
                            href="https://www.linkedin.com/in/abdullah-khalid-586aba21b/"
                            className="text-black hover:text-lime-600 underline"
                        >
                            LinkedIn
                        </a>
                        <span className="text-zinc-400">—</span>
                        <a
                            href="https://github.com/abdullah22055/"
                            className="text-black hover:text-lime-600 underline"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                    <h2 className="text-xl font-bold text-lime-600 uppercase tracking-tight">
                        Summary
                    </h2>
                    <p className="text-sm font-mono">
                        eWPTX and eJPT certified penetration tester with hands-on experience in exploiting
                        web applications, APIs, network infrastructure, and hosts. I&apos;ve used industry
                        tools like Burp Suite Pro, Nmap, and Metasploit. Specialized in identifying complex
                        logic flaws like insecure deserialization (PHP and JAVA) and JWT manipulation.
                        Proficient in Python, C++, and PHP, with the ability to conduct manual source code
                        analysis to identify security defects during white-box assessments. As part of my
                        final year project, I&apos;ve conducted research and penetration testing on APIs, AI
                        models (NLP semantic search and IDS evasion), network infrastructure, and document
                        findings to industry standards.
                    </p>
                </div>
            </section>
         
         {/* --- WORK EXPERIENCE --- */}
            <section>
                <h2 className="text-xl font-bold text-lime-600 mb-6 uppercase tracking-tight">
                    Experience
                </h2>
                <div className="border-l border-gray-200 pl-6 space-y-8">
                    <ExperienceItem
                        title="Cybersecurity Intern"
                        company="Devsinc"
                        date="Aug 2025 – Nov 2025"
                        bullets={[
                            "Performed end-to-end VAPT and identified security flaws and two critical vulnerabilities including File Upload and XSS.",
                            "Conducted manual and automated testing using Burp Suite Pro and OWASP ZAP to ensure PCI DSS compliance.",
                            "Assisted in preparing vulnerability assessment reports, participated in re-testing to validate client remediations.",
                            "Delved into cloud attack surface review, topology mapping and completed AWS S3 Enumeration Basics at Pwned Labs.",
                        ]}
                    />
                </div>

               <div className="border-l border-gray-200 pl-6 space-y-8">
                    <ExperienceItem
                        title="Independent Penetration Tester & Security Researcher"
                        company="Self-employed"
                        date="June 2024 – Present"
                        bullets={[
                            "Conducting continuous offensive security research, lab-based pentesting, and certification-aligned engagements outside of formal employment.",
                            "Completed the eWPTX (Web Application Penetration Tester eXtreme) practical examination, an 18-hour engagement focused on API pentesting, SQLi, Insecure Deserialization, JWT Manipulation.",
                            "Cleared eJPT (Junior Penetration Tester) certification, a 48-hour engagement focused on network, host-based and basic web application pentesting and vulnerability assessment.",
                            "Developing security assesment findings report of my Final Year Project according to industry practices.",
                        ]}
                    />
                </div>

            </section>

            {/* --- CERTIFICATIONS --- */}
            <section>
                <h2 className="text-xl font-bold text-lime-600 mb-6 uppercase tracking-tight">
                    Certifications
                </h2>
                <ul className="space-y-2 text-sm text-gray-600 list-disc list-inside font-mono">
                    <li>eWPTX (Web Application Penetration Tester eXtreme)</li>
                    <li>eJPT (Junior Penetration Tester)</li>
                    <li>Google Cybersecurity Professional Certificate</li>
                    <li>Cybersecurity &amp; Ethical Hacking — Boston Institute of Analytics</li>
                </ul>
            </section>

            {/* --- TECHNICAL SKILLS --- */}
            <section>
                <h2 className="text-xl font-bold text-lime-600 mb-6 uppercase tracking-tight">
                    Technical Skills
                </h2>
                <ul className="space-y-3 text-sm text-gray-600 font-mono">
                    <li>
                        <strong className="text-black uppercase">Tools:</strong> Burp Suite Pro, Nmap, Nessus,
                        SQLmap, Nikto, Sublist3r, msfconsole, MobSF (Static Analysis)
                    </li>
                    <li>
                        <strong className="text-black uppercase">Languages:</strong> Python, Bash, SQL, C++,
                        PHP, JAVA
                    </li>
                    <li>
                        <strong className="text-black uppercase">Frameworks:</strong> OWASP Top 10, CVSS v3.1,
                        NIST, MITRE ATT&amp;CK
                    </li>
                    <li>
                        <strong className="text-black uppercase">Methodologies:</strong> VAPT Lifecycle,
                        Black/Grey/White-box Pentesting, OSINT
                    </li>
                </ul>
            </section>

            

            {/* --- EDUCATION --- */}
            <section>
                <h2 className="text-xl font-bold text-lime-600 mb-6 uppercase tracking-tight">
                    Education
                </h2>
                <p className="text-black font-bold">B.Sc. Computer Engineering</p>
                <p className="text-sm text-zinc-500">COMSATS University Islamabad (Lahore Campus)</p>
            </section>
        </div>
    );
}