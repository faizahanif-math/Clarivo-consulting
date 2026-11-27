import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';

const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Why Choose Us', to: '/why-choose-us' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/90 bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-10px_rgba(15,23,42,0.08)]'
          : 'border-b border-slate-200/70 bg-white'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link to="/" aria-label="Clarivo Consulting Home" className="shrink-0">
          <BrandLogo variant="dark" showTagline />
        </Link>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[14.5px] font-medium transition-colors duration-300 ${
                  isActive
                    ? 'text-[#0F172A] font-semibold'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[1px] h-[2px] rounded-full bg-[#14B8A6]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Action Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={siteConfig.phones[0].whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14px] font-medium text-[#0F172A] transition-all duration-300 hover:border-[#0F172A] hover:bg-slate-50"
          >
            <MessageCircle className="h-4 w-4 text-[#059669]" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/consultation"
            className="btn-corporate-primary inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-[14px] font-semibold"
          >
            Book Consultation
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0F172A] transition-colors hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 shadow-lg lg:hidden animate-fade-in">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {primaryNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-[#0F172A] font-semibold'
                      : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="my-2 border-t border-slate-100 pt-2 flex flex-wrap gap-x-5 gap-y-1 px-3.5 text-[13px] text-[#64748B]">
              <Link to="/global-clients" className="py-1 hover:text-[#0F172A]">
                Global Clients
              </Link>
              <Link to="/industries" className="py-1 hover:text-[#0F172A]">
                Industries
              </Link>
              <Link to="/why-choose-us" className="py-1 hover:text-[#0F172A]">
                Why Choose Us
              </Link>
              <Link to="/testimonials" className="py-1 hover:text-[#0F172A]">
                Testimonials
              </Link>
              <Link to="/blog" className="py-1 hover:text-[#0F172A]">
                Insights &amp; Blog
              </Link>
            </div>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <Link
              to="/consultation"
              className="btn-corporate-primary inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-[14.5px] font-semibold"
            >
              Book Consultation
            </Link>
            <a
              href={siteConfig.phones[0].whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-[14.5px] font-medium text-[#0F172A]"
            >
              <MessageCircle className="h-4 w-4 text-[#059669]" />
              <span>WhatsApp Now ({siteConfig.phones[0].display})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
