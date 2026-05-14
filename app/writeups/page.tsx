// app/writeups/page.tsx (or components/Writeups.tsx)
"use client";

import React, { useState, useMemo } from "react";

interface Post {
  date: string;
  title: string;
  desc: string;
  url: string;
}

interface Project {
  title: string;
  desc: string;
  details?: string[];
  url: string;
}

export default function Writeups() {
  const [searchQuery, setSearchQuery] = useState("");

  const posts: Post[] = [
    {
      date: "Apr 2025",
      title:
        "Host & Network Penetration Testing: The Metasploit Framework CTF 1 Walkthrough",
      desc: "Walkthrough of the Metasploit Framework CTF 1 from INE's eJPT learning path.",
      url: "https://medium.com/@mabdullahbinkhalid04/host-network-penetration-testing-the-metasploit-framework-ctf-1-walkthrough-e293c5a948eb",
    },
    {
      date: "Apr 2025",
      title:
        "Host & Network Penetration Testing: The Metasploit Framework CTF 2 Walkthrough",
      desc: "Walkthrough of the Metasploit Framework CTF 2 from INE's eJPT learning path.",
      url: "https://medium.com/@mabdullahbinkhalid04/host-network-penetration-testing-the-metasploit-framework-ctf-2-walkthrough-c12ea53a511b",
    },
    {
      date: "Apr 2025",
      title:
        "Host & Network Penetration Testing: System-Host Based Attacks CTF 1 Walkthrough",
      desc: "Walkthrough of System-Host Based Attacks CTF 1 from INE's eJPT learning path.",
      url: "https://medium.com/@mabdullahbinkhalid04/ine-ejpt-student-learning-path-host-network-penetration-testing-system-host-based-attacks-ctf-84230a8f606e",
    },
    {
      date: "Apr 2025",
      title:
        "Host & Network Penetration Testing: System-Host Based Attacks CTF 2 Walkthrough",
      desc: "Walkthrough of System-Host Based Attacks CTF 2 from INE's eJPT learning path.",
      url: "https://medium.com/@mabdullahbinkhalid04/host-network-penetration-testing-system-host-based-attacks-ctf-2-walkthrough-b5bbb8c72dd0",
    },
    {
      date: "Apr 2025",
      title: "Assessment Methodologies: Enumeration CTF 1 Walkthrough",
      desc: "Walkthrough of the Enumeration CTF 1 from INE's eJPT learning path.",
      url: "https://medium.com/@mabdullahbinkhalid04/ine-ejpt-student-learning-path-assessment-methodologies-enumeration-ctf-1-walkthrough-d5e0e32b8e3d",
    },
    {
      date: "Apr 2025",
      title:
        "Assessment Methodologies: Footprinting and Scanning CTF 1 Walkthrough",
      desc: "Walkthrough of Footprinting and Scanning CTF 1 from INE's eJPT learning path.",
      url: "https://medium.com/@mabdullahbinkhalid04/ine-ejpt-student-learning-path-assessment-methodologies-footprinting-and-scanning-ctf-1-e5bebd885324",
    },
  ];

  const projects: Project[] = [
    {
      title: "Sky-Vault (FYP): Pentest Report",
      desc: "Final Year Project - Research and pentesting of a storage system integrating APIs and behavior-based IDS.",
      details: [
        "NLP-based semantic search",
        "Professional Pentest Report scoping APIs and AI models",
      ],
      url: "https://drive.google.com/file/d/1AFAeEXFhTE0EKciq0eLLn4-HJ-WdscGu/view?usp=drive_link",
    },
    {
      title: "Automated Subdomain & Recon Tool",
      desc: "Python-based OSINT automation tool integrating Shodan, VirusTotal, and GitHub APIs.",
      url: "https://github.com/abdullah22055/Subdomain-Discovery-Recon-Tool",
    },
    {
      title: "POP Restaurant (HTB)",
      desc: "Exploited insecure object injection leading to Remote Code Execution (RCE).",
      url: "https://drive.google.com/file/d/1NKkpvyMfIT3nCfjwv7vb3UUS6SE2zwRb/view",
    },
    {
      title: "Bookstore (THM)",
      desc: "Identified LFI, performed REST API testing, and achieved privilege escalation.",
      url: "https://drive.google.com/file/d/1zIWG9tO0aOdmRjL-Vq8CYLg_uCrZo6Oz/view",
    },
  ];

  const filteredPosts = useMemo(() => {
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.desc.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, posts]);

  return (
    <div className="max-w-4xl mx-auto space-y-16 py-12 px-6 font-mono text-zinc-900 bg-white min-h-screen">
      {/* --- HEADER & SEARCH --- */}
      <header className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1 bg-lime-500" />
          <h1 className="text-4xl font-bold tracking-tighter uppercase">
            Writeups <span className="text-zinc-400">&amp;</span> Work
          </h1>
        </div>

        <div className="group relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-400 group-focus-within:text-lime-600 transition-colors">
            <span className="text-sm tracking-widest">_SEARCH:</span>
          </div>
          <input
            type="text"
            placeholder="query vulnerabilities, labs, or tools..."
            className="w-full pl-24 p-4 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-lime-500/20 focus:border-lime-500 transition-all placeholder:text-zinc-300 font-mono text-sm"
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search writeups"
          />
        </div>
      </header>

      {/* --- RESEARCH REPOS WITH CLICKABLE LINKS BELOW EACH HEADING --- */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12">
        {/* AWS S3 Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em]">
              Intro to AWS S3 and Lab Enumeration PoC
            </h2>
            <div className="h-px flex-1 bg-zinc-100" />
          </div>
          <a
            href="https://github.com/abdullah22055/AWS-S3-Basics-Enumeration-/blob/main/S3_Basics_%26_Enum.md"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-lime-600 transition-colors group"
          >
            <span className="text-lime-500">→</span>
            <span className="underline-offset-2 group-hover:underline">
              View Repository
            </span>
            <span className="text-[10px]">
              github.com/abdullah22055/AWS-S3-Basics-Enumeration
            </span>
          </a>
        </div>

        {/* OOB SQLi Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em]">
              Out of Band (OOB) SQLi Case Study
            </h2>
            <div className="h-px flex-1 bg-zinc-100" />
          </div>
          <a
            href="https://github.com/abdullah22055/OOB-SQLi-Case-Study-/blob/main/OOB-SQLi-PENTEST-Case-Study.md"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-lime-600 transition-colors group"
          >
            <span className="text-lime-500">→</span>
            <span className="underline-offset-2 group-hover:underline">
              View Repository
            </span>
            <span className="text-[10px]">
              github.com/abdullah22055/OOB-SQLi-Case-Study
            </span>
          </a>
        </div>

        {/* JWT Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em]">
              JWT Anatomy and PoC
            </h2>
            <div className="h-px flex-1 bg-zinc-100" />
          </div>
          <a
            href="https://github.com/abdullah22055/JWT-PoC/blob/main/JSON%20Web%20Tokens%20(JWT).md"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-lime-600 transition-colors group"
          >
            <span className="text-lime-500">→</span>
            <span className="underline-offset-2 group-hover:underline">
              View Repository
            </span>
            <span className="text-[10px]">
              github.com/abdullah22055/JWT-PoC
            </span>
          </a>
        </div>

        {/* eJPT Labs Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em]">
              eJPT Lab Walkthroughs
            </h2>
            <div className="h-px flex-1 bg-zinc-100" />
          </div>
          <a
            href="https://medium.com/@mabdullahbinkhalid04"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-lime-600 transition-colors group"
          >
            <span className="text-lime-500">→</span>
            <span className="underline-offset-2 group-hover:underline">
              View Medium Profile
            </span>
            <span className="text-[10px]">@mabdullahbinkhalid04</span>
          </a>
        </div>

        {/* Blog Posts */}
        <div className="pt-4 border-t border-zinc-100">
          <div className="grid gap-10">
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <a
                  key={post.title}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block border-l-2 border-zinc-100 pl-8 hover:border-lime-500 transition-all"
                >
                  <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold mb-2 block">
                    {post.date}
                  </span>
                  <h3 className="text-xl font-bold group-hover:text-lime-600 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-zinc-500 text-sm mt-2 max-w-2xl leading-relaxed">
                    {post.desc}
                  </p>
                  <div className="mt-3 flex items-center text-[10px] font-bold text-zinc-300 group-hover:text-lime-500 transition-colors uppercase tracking-widest">
                    Read on Medium
                    <span className="ml-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                      →
                    </span>
                  </div>
                </a>
              ))
            ) : (
              <div className="py-10 text-center border-2 border-dashed border-zinc-100 rounded-xl">
                <p className="text-zinc-400 italic font-mono">
                  No matches found for &quot;{searchQuery}&quot;
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* --- PROJECTS --- */}
      <section className="animate-in fade-in slide-in-from-bottom-6 duration-1000">
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-sm font-black text-lime-600 uppercase tracking-[0.2em]">
            Security Projects
          </h2>
          <div className="h-px flex-1 bg-zinc-100" />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((proj) => (
            <a
              key={proj.title}
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col h-full p-6 bg-zinc-50 border border-zinc-100 rounded-xl hover:shadow-xl hover:shadow-lime-500/5 hover:border-lime-500/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg leading-tight group-hover:text-lime-700 transition-colors">
                  {proj.title}
                </h3>
                <div className="p-2 bg-white rounded border border-zinc-200 group-hover:border-lime-200 group-hover:text-lime-600 transition-all">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </div>
              </div>

              <p className="text-sm text-zinc-600 flex-grow leading-relaxed">
                {proj.desc}
              </p>

              {proj.details && (
                <ul className="mt-4 pt-4 border-t border-zinc-200/50 space-y-2">
                  {proj.details.map((detail, i) => (
                    <li
                      key={i}
                      className="text-[11px] text-zinc-400 flex items-start gap-2"
                    >
                      <span className="text-lime-500 mt-1">▹</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              )}
            </a>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="pt-12 border-t border-zinc-100 text-center">
        <p className="text-[10px] text-zinc-400 uppercase tracking-[0.3em] font-mono">
          &copy; {new Date().getFullYear()} • Compiled by Abdullah
        </p>
      </footer>
    </div>
  );
}
