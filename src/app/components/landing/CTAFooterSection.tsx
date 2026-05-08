import { motion } from 'motion/react';
import { ArrowRight, Twitter, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

export function CTAFooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="bg-[#0A0A0A]">
      {/* CTA Banner */}
      <div className="relative overflow-hidden border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center lg:text-left"
            >
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white mb-4 leading-[1.1]"
              >
                READY TO TAKE
                <br />
                CONTROL OF YOUR
                <br />
                <span className="text-neutral-500">MUSICAL FUTURE</span>
              </motion.h2>
            </motion.div>

            {/* Right Content - CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to="/explore"
                className="group inline-flex items-center gap-4 pl-10 pr-3 py-3 bg-white text-neutral-900 rounded-full hover:bg-neutral-100 transition-all duration-300"
              >
                <span className="text-lg font-medium">Browse Concerts</span>
                <div className="w-12 h-12 rounded-full bg-neutral-900 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Large 3D Typography */}
      <div className="relative overflow-hidden py-12 lg:py-16 border-t border-neutral-800">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2
            className="text-[12vw] sm:text-[10vw] lg:text-[14vw] font-bold tracking-tighter leading-none select-none"
            style={{
              color: 'transparent',
              WebkitTextStroke: '2px #262626',
              textShadow: '0 0 60px rgba(255,255,255,0.05)',
            }}
          >
            CONCERTHUB
          </h2>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
            {/* Logo + Description */}
            <div className="lg:col-span-5">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
                <img
                  src="/android-chrome-512x512.png"
                  alt="ConcertHub"
                  className="w-10 h-10 rounded-xl object-contain"
                />
                <span className="text-xl font-bold text-white tracking-tight">ConcertHub</span>
              </Link>
              <p className="text-neutral-500 text-sm max-w-sm leading-relaxed mb-6">
                The premier platform for live music discovery and secure ticketing. Experience
                seamless access to the world&apos;s most anticipated events.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <a
                  href="https://x.com/concerthub123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/conc3rt_hub?igsh=b3RwMGNxODZ1NXd6&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://id.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-neutral-400 hover:text-white hover:border-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {/* Platform Links */}
                <div>
                  <h3 className="text-white font-semibold mb-5 text-sm">Platform</h3>
                  <ul className="space-y-3">
                    <li>
                      <FooterLink href="/explore">Browse Events</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="/favorites">Saved Concerts</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Partner Venues</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Artist Directory</FooterLink>
                    </li>
                  </ul>
                </div>

                {/* Company Links */}
                <div>
                  <h3 className="text-white font-semibold mb-5 text-sm">Company</h3>
                  <ul className="space-y-3">
                    <li>
                      <FooterLink href="#">About Us</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Careers</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Press</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Cookie Policy</FooterLink>
                    </li>
                  </ul>
                </div>

                {/* Resource Links */}
                <div>
                  <h3 className="text-white font-semibold mb-5 text-sm">Resource</h3>
                  <ul className="space-y-3">
                    <li>
                      <FooterLink href="#">Customers</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Strategic</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">E-books & Guides</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Webinar</FooterLink>
                    </li>
                  </ul>
                </div>

                {/* Support Links */}
                <div>
                  <h3 className="text-white font-semibold mb-5 text-sm">Support</h3>
                  <ul className="space-y-3">
                    <li>
                      <FooterLink href="#">Help Center</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Contact</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Privacy</FooterLink>
                    </li>
                    <li>
                      <FooterLink href="#">Terms</FooterLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-800" />

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-neutral-500 text-sm">© {currentYear} ConcertHub</p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-neutral-500 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-neutral-500 hover:text-white transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

function FooterLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link
      to={href}
      className="text-neutral-500 hover:text-white transition-colors text-sm flex items-center group"
    >
      {children}
      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
    </Link>
  );
}
