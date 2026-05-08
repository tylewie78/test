const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Speaking", href: "#speaking" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/tylewie" },
  { label: "X", href: "https://x.com/tylewis_ent" },
  { label: "LinkedIn", href: "https://linkedin.com/in/tylewie" },
  { label: "TikTok", href: "https://tiktok.com/@the_tylewis" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e2e] px-6 md:px-12 pt-12 pb-10">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          <div>
            <div className="text-sm font-bold tracking-[0.22em] text-white uppercase mb-2">
              Ty Lewis
            </div>
            <p className="text-[11px] text-[#60608a] max-w-[200px] leading-relaxed">
              Speaker · Consultant · Mentor
              <br />
              tylewie.com
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.2em] text-[#60608a] uppercase mb-4">
                Navigate
              </div>
              <div className="flex flex-col gap-3">
                {navLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="text-sm text-[#60608a] hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-semibold tracking-[0.2em] text-[#60608a] uppercase mb-4">
                Connect
              </div>
              <div className="flex flex-col gap-3">
                {socialLinks.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#60608a] hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 border-t border-[#1e1e2e] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-[#60608a]">
            © 2025 Ty Lewis. All rights reserved.
          </p>
          <a
            href="mailto:ty@tylewie.com"
            className="text-[11px] text-[#60608a] hover:text-[#c8a86e] transition-colors"
          >
            ty@tylewie.com
          </a>
        </div>
      </div>
    </footer>
  );
}
