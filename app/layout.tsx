import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Portfolio",
  description: "My personal portfolio website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navLinks = [
    { name: "Writeups & Work", href: "/writeups" },
    { name: "About", href: "/about" },
    { name: "Certifications", href: "/certifications" },
    { name: "Profile", href: "/" },
  ];

  return (
    <html lang="en" className="bg-white text-black">
      <head>
        {/* Force light mode */}
        <meta name="color-scheme" content="light only" />
        <meta name="theme-color" content="#ffffff" />
        <style>{`
          html {
            color-scheme: light !important;
          }
          body {
            background: #ffffff !important;
            color: #000000 !important;
          }
        `}</style>
      </head>
      <body className="bg-white text-black font-mono selection:bg-lime-500/30 min-h-screen">
        <nav className="flex justify-end gap-8 py-8 pr-6 bg-white">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-lime-600 transition-colors uppercase text-sm tracking-widest text-black"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <main className="w-full px-6 py-4 bg-white">
          {children}
        </main>
      </body>
    </html>
  );
}