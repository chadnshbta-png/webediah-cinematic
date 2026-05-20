const FOOTER_LINKS = {
  Services: ['Cloud Hosting', 'Web Development', 'Ecommerce', 'Mobile Apps', 'Digital Marketing'],
  Company:  ['About Us', 'Our Work', 'Blog', 'Careers', 'Press'],
  Support:  ['Documentation', 'Help Center', 'Status', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-white/[0.04]"
      style={{ background: 'rgba(11,15,23,0.95)' }}
    >
      <div className="max-w-[1280px] mx-auto px-16 pt-14 pb-8">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 pb-14 border-b border-white/[0.04]">

          {/* Brand */}
          <div>
            <a
              href="#"
              className="block text-[21px] font-bold tracking-tight mb-4 cursor-none"
              style={{
                background: 'linear-gradient(135deg,#F5F7FA,#00D1FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              WEBEDIAH
            </a>
            <p className="font-inter text-[12px] leading-[1.85] text-muted max-w-[240px] mb-6">
              Complete technology solutions powered by innovation, cloud infrastructure, and advanced
              development. Building the future, one project at a time.
            </p>
            {/* Socials */}
            <div className="flex gap-2.5">
              {['𝕏', 'in', 'f', '▶'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-[34px] h-[34px] rounded-[9px] flex items-center justify-center text-[13px] text-muted cursor-none border border-white/[0.07] bg-white/[0.04] hover:bg-neon/[0.09] hover:border-neon/[0.25] hover:text-neon hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(0,209,255,0.18)] transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {(Object.entries(FOOTER_LINKS) as [string, string[]][]).map(([col, links]) => (
            <div key={col}>
              <h5 className="text-[10px] font-semibold tracking-[2px] uppercase text-white mb-4.5">
                {col}
              </h5>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-inter text-[12px] text-muted hover:text-white transition-colors duration-300 cursor-none"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-7 gap-4">
          <p className="font-inter text-[11px]" style={{ color: 'rgba(156,163,175,0.35)' }}>
            © 2025 Webediah. All rights reserved. Michigan, USA.
          </p>

          {/* Glow separator */}
          <div
            className="hidden sm:block h-px w-[380px]"
            style={{
              background: 'linear-gradient(90deg,transparent,#00D1FF,#7A5CFF,transparent)',
              opacity: 0.25,
            }}
          />

          <p className="font-inter text-[11px]" style={{ color: 'rgba(156,163,175,0.35)' }}>
            info@webediah.com · +1 (844) 860 6446
          </p>
        </div>

      </div>
    </footer>
  );
}
