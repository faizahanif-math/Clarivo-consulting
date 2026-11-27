import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { LinkedInIcon } from './LinkedInIcon';
import { BrandLogo } from './BrandLogo';
import { siteConfig } from '../data/siteConfig';
import { servicesData } from '../data/services';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: About Clarivo Consulting */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" aria-label="Clarivo Consulting">
              <BrandLogo variant="light" showTagline />
            </Link>
            <p className="text-[14px] leading-relaxed text-slate-400">
              Clarivo Consulting is an international tax, accounting, financial reporting, and business advisory firm serving organizations locally and across the GCC, UK, USA, and Pakistan.
            </p>
            <p className="text-[12.5px] font-medium text-[#14B8A6]">
              International &amp; Domestic Practice
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white mb-4 font-['Inter']">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link to="/" className="text-slate-400 transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-400 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/consultants" className="text-slate-400 transition-colors hover:text-white">
                  Accountants &amp; Consultants
                </Link>
              </li>
              <li>
                <Link to="/global-clients" className="text-slate-400 transition-colors hover:text-white">
                  Global Clients
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-400 transition-colors hover:text-white">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link to="/why-choose-us" className="text-slate-400 transition-colors hover:text-white">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-slate-400 transition-colors hover:text-white">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-400 transition-colors hover:text-white">
                  Tax &amp; FBR Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-slate-400 transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white mb-4 font-['Inter']">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {servicesData.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="text-[#14B8A6] font-medium transition-colors hover:text-white"
                >
                  View All Services &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white mb-4 font-['Inter']">
              Contact Information
            </h3>
            <ul className="space-y-3 text-[14px] text-slate-400">
              {siteConfig.phones.map((phone) => (
                <li key={phone.display} className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                  <a href={phone.href} className="hover:text-white transition-colors">
                    {phone.display}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                <a
                  href={`mailto:${siteConfig.email.primary}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.email.primary}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>{siteConfig.officeAddress.line2}</span>
              </li>
            </ul>
          </div>

          {/* Column 5 & 6: Legal Pages & Social Media */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white mb-4 font-['Inter']">
                Legal Pages
              </h3>
              <ul className="space-y-2.5 text-[14px]">
                <li>
                  <Link
                    to="/privacy-policy"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/consultation"
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    Book Consultation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-wider text-white mb-4 font-['Inter']">
                Social Media
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Clarivo Consulting LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300 transition-colors hover:border-[#14B8A6] hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Clarivo Consulting WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300 transition-colors hover:border-[#14B8A6] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  aria-label="Contact Clarivo Consulting"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/70 text-slate-300 transition-colors hover:border-[#14B8A6] hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-[13.5px] text-slate-400 sm:flex-row">
          <p>{siteConfig.copyright}</p>
          <p className="text-slate-500">
            Confidential Tax, Accounting &amp; Regulatory Advisory
          </p>
        </div>
      </div>
    </footer>
  );
}
