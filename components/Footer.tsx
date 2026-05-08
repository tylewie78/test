import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  { label: "Keynote Speaking", href: "/services/keynote-speaking" },
  { label: "Business Consulting", href: "/services/business-consulting" },
  { label: "Mentorship & Coaching", href: "/services/mentorship" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/tylewie" },
  { label: "X (Twitter)", href: "https://x.com/tylewis_ent" },
  { label: "LinkedIn", href: "https://linkedin.com/in/tylewie" },
  { label: "TikTok", href: "https://tiktok.com/@the_tylewis" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#e5e1db]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-md bg-[#0d7a5e] flex items-center justify-center">
                <span className="text-white text-[10px] font-bold tracking-tight">TL</span>
              </div>
              <span className="text-sm font-semibold text-[#18181b]">Ty Lewis</span>
            </Link>
            <p className="text-xs text-[#6b7280] leading-relaxed max-w-[180px]">
              Speaker · Consultant · Mentor. Turning real talk into real results.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <div className="text-[10px] font-semibold tracking-[0.18em] text-[#6b7280] uppercase mb-4">
              Navigation
            </div>
            <div className="flex flex-col gap-3">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="text-sm text-[#6b7280] hover:text-[#18181b] transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div className="text-[10px] font-semibold tracking-[0.18em] text-[#6b7280] uppercase mb-4">
              Services
            </div>
            <div className="flex flex-col gap-3">
              {serviceLinks.map((l) => (
                <Link key={l.href} href={l.href} className="text-sm text-[#6b7280] hover:text-[#18181b] transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div className="text-[10px] font-semibold tracking-[0.18em] text-[#6b7280] uppercase mb-4">
              Connect
            </div>
            <div className="flex flex-col gap-3">
              {socialLinks.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm text-[#6b7280] hover:text-[#18181b] transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#e5e1db] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#6b7280]">© 2025 Ty Lewis. All rights reserved.</p>
          <a href="mailto:ty@tylewie.com" className="text-xs text-[#6b7280] hover:text-[#0d7a5e] transition-colors">
            ty@tylewie.com
          </a>
        </div>
      </div>
    </footer>
  );
}
