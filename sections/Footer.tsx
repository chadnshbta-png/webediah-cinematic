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
      <div className="max-w-[1280px] mx-auto section-px pt-12 sm:pt-14 pb-7 sm:pb-8">

        {/* Top grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-14 pb-10 sm:pb-14 border-b border-white/[0.04]">

          {/* Brand — full width on mobile */}
          <div className="col-span-2 sm:col-span-2 lg:col-span-1">
            <a
              href="#"
              className="block text-[19px] sm:text-[21px] font-bold tracking-tight mb-3 sm:mb-4"
              style={{ background: 'linear-gradient(135deg,#F5F7FA,#00D1FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              WEBEDIAH
            </a>
            <p className="font-inter text-[12px] leading-[1.85] text-muted max-w-[280px] mb-5 sm:mb-6">
              Complete technology solutions powered by innovation, cloud infrastructure, and advanced development.
            </p>
            <div className="flex gap-2">
              {['𝕏', 'in', 'f', '▶'].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 sm:w-[34px] sm:h-[34px] rounded-[9px] flex items-center justify-center text-[12px] sm:text-[13px] text-muted border border-white/[0.07] bg-white/[0.04] hover:bg-neon/[0.09] hover:border-neon/[0.25] hover:text-neon hover:-translate-y-1 hover:shadow-[0_0_16px_rgba(0,209,255,0.18)] transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {(Object.entries(FOOTER_LINKS) as [string, string[]][]).map(([col, links]) => (
            <div key={col}>
              <h5 className="text-[9px] sm:text-[10px] font-semibold tracking-[2px] uppercase text-white mb-4">
                {col}
              </h5>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-inter text-[11px] sm:text-[12px] text-muted hover:text-white transition-colors duration-300"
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
        <div className="flex flex-col sm:flex-row items-center justify-between pt-5 sm:pt-7 gap-3 sm:gap-4">
          <p className="font-inter text-[10px] sm:text-[11px] text-center sm:text-left" style={{ color: 'rgba(156,163,175,0.35)' }}>
            © 2025 Webediah. All rights reserved. Michigan, USA.
          </p>

          <div
            className="hidden sm:block h-px w-[300px] lg:w-[380px]"
            style={{ background: 'linear-gradient(90deg,transparent,#00D1FF,#7A5CFF,transparent)', opacity: 0.25 }}
          />

          <p className="font-inter text-[10px] sm:text-[11px] text-center sm:text-right" style={{ color: 'rgba(156,163,175,0.35)' }}>
            info@webediah.com · +1 (844) 860 6446
          </p>
        </div>

      </div>
    </footer>
  );
}
