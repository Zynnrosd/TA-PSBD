import { motion } from 'motion/react';
import { ArrowRight, Music2, Twitter, Instagram, Linkedin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

export function CTAFooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <section className="bg-[#FAFAFA]">
      {/* CTA Banner */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-100 via-neutral-50 to-neutral-100" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-neutral-200/50 via-transparent to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 mb-4"
              >
                Ready to experience
                <br />
                live music?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-neutral-500 max-w-md"
              >
                Join thousands of music lovers and never miss your favorite artists.
              </motion.p>
            </div>

            {/* Right Content - CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Link
                to="/explore"
                className="group inline-flex items-center gap-4 pl-10 pr-3 py-3 bg-neutral-900 text-white rounded-full hover:bg-black transition-all duration-300"
              >
                <span className="text-lg font-medium">Browse Concerts</span>
                <div className="w-12 h-12 rounded-full bg-white text-neutral-900 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
            {/* Logo + Newsletter */}
            <div className="lg:col-span-5">
              <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
                <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center">
                  <Music2 className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold text-neutral-900 tracking-tight">
                  ConcertHub
                </span>
              </Link>
              <p className="text-neutral-500 text-sm max-w-sm leading-relaxed mb-6">
                The premier platform for live music discovery and secure ticketing. Experience
                seamless access to the world&apos;s most anticipated events.
              </p>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-12">
                {/* Platform Links */}
                <div>
                  <h3 className="text-neutral-900 font-semibold mb-5 text-sm">Platform</h3>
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

                {/* Support Links */}
                <div>
                  <h3 className="text-neutral-900 font-semibold mb-5 text-sm">Support</h3>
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

                {/* Connect Links */}
                <div>
                  <h3 className="text-neutral-900 font-semibold mb-5 text-sm">Connect</h3>
                  <ul className="space-y-3">
                    <li>
                      <SocialLink href="#" icon={<Twitter className="w-4 h-4" />}>
                        Twitter
                      </SocialLink>
                    </li>
                    <li>
                      <SocialLink href="#" icon={<Instagram className="w-4 h-4" />}>
                        Instagram
                      </SocialLink>
                    </li>
                    <li>
                      <SocialLink href="#" icon={<Linkedin className="w-4 h-4" />}>
                        LinkedIn
                      </SocialLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-neutral-200" />

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-neutral-400 text-sm">© {currentYear} ConcertHub</p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-neutral-400 hover:text-neutral-600 transition-colors">
                Cookies
              </a>
              <a href="#" className="text-neutral-400 hover:text-neutral-600 transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}

function SocialLink({
  icon,
  href,
  children,
}: {
  icon: React.ReactNode;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="text-neutral-500 hover:text-neutral-900 transition-colors text-sm flex items-center group"
    >
      <span className="mr-2">{icon}</span>
      {children}
      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
    </a>
  );
}

function FooterLink({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <Link
      to={href}
      className="text-neutral-500 hover:text-neutral-900 transition-colors text-sm flex items-center group"
    >
      {children}
      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-200" />
    </Link>
  );
}
