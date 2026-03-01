import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-navy-dark text-cream/80">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <img src="/images/logo.png" alt="RPS" className="h-12 w-auto" />
              <div>
                <div className="text-cream font-heading text-lg font-bold">RPS Public School</div>
                <div className="text-gold/70 text-[10px] tracking-widest uppercase">Est. 1998</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5 text-cream/60">
              Nurturing young minds with a commitment to academic excellence, moral values, and holistic development for over two decades.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-cream/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-navy transition-all duration-300">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-cream font-heading text-lg font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'Academics', path: '/academics' },
                { label: 'Admissions', path: '/admissions' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm hover:text-gold transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-cream font-heading text-lg font-semibold mb-5">Academics</h4>
            <ul className="space-y-2.5">
              {['Primary Wing (I-V)', 'Middle Wing (VI-VIII)', 'Senior Secondary (IX-XII)', 'CBSE Curriculum', 'Co-Curricular Activities', 'Examination Pattern'].map((item) => (
                <li key={item}>
                  <Link to="/academics" className="text-sm hover:text-gold transition-colors duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-maroon/60" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-cream font-heading text-lg font-semibold mb-5">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                <span>Sector 12, Dwarka, New Delhi – 110078</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone size={16} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <p>+91 98765 43210</p>
                  <p>+91 11 2567 8900</p>
                </div>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail size={16} className="text-gold shrink-0 mt-0.5" />
                <span>info@rpspublicschool.edu.in</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Clock size={16} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <p>Mon – Fri: 8:00 AM – 3:00 PM</p>
                  <p>Sat: 8:00 AM – 12:30 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} RPS Public School. All rights reserved. CBSE Affiliation No: 2130456
          </p>
          <button onClick={scrollToTop} className="flex items-center gap-2 text-xs text-cream/50 hover:text-gold transition-colors">
            Back to top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
