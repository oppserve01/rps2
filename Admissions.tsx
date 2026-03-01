import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Users, Trophy, Star, Quote, ArrowRight, Shield, Heart, Lightbulb, FlaskConical, Monitor, Palette, Music, Dumbbell } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const stats = [
  { number: '25+', label: 'Years of Excellence', icon: Trophy },
  { number: '3000+', label: 'Students Enrolled', icon: Users },
  { number: '180+', label: 'Qualified Faculty', icon: GraduationCap },
  { number: '98.5%', label: 'Board Results', icon: Star },
];

const academics = [
  { title: 'Primary Wing', grades: 'Classes I – V', desc: 'Building strong foundations through experiential learning, activity-based pedagogy, and nurturing curiosity in young minds.', icon: BookOpen, color: 'bg-maroon/10 text-maroon' },
  { title: 'Middle Wing', grades: 'Classes VI – VIII', desc: 'Developing critical thinking and analytical skills with a balanced curriculum that encourages exploration and creativity.', icon: FlaskConical, color: 'bg-navy/10 text-navy' },
  { title: 'Senior Secondary', grades: 'Classes IX – XII', desc: 'Preparing students for competitive examinations and higher education with specialized streams and expert mentorship.', icon: GraduationCap, color: 'bg-gold/20 text-gold-dark' },
];

const facilities = [
  { name: 'Science Laboratories', icon: FlaskConical, img: '/images/lab.jpg' },
  { name: 'Computer Lab', icon: Monitor, img: '/images/computer-lab.jpg' },
  { name: 'Library', icon: BookOpen, img: '/images/library.jpg' },
  { name: 'Sports Complex', icon: Dumbbell, img: '/images/sports.jpg' },
  { name: 'Art Studio', icon: Palette, img: '/images/art-room.jpg' },
  { name: 'Auditorium', icon: Music, img: '/images/assembly.jpg' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Parent, Class VIII', text: 'RPS has been instrumental in shaping my daughter\'s personality. The teachers go beyond academics to ensure every child grows into a confident individual. We couldn\'t have asked for a better school.' },
  { name: 'Rajesh Kumar', role: 'Alumni, Batch of 2019', text: 'The values and discipline I learned at RPS have stayed with me through my engineering at IIT Delhi. The school prepared me not just academically but for life\'s challenges.' },
  { name: 'Dr. Meena Agarwal', role: 'Parent, Class XI', text: 'What sets RPS apart is their genuine care for each student. The faculty maintains an excellent balance between academics and extracurricular activities. Truly a school that delivers on its promises.' },
];

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/hero-campus.jpg" alt="RPS Public School Campus" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/70 to-navy-dark/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="inline-block font-accent text-gold text-lg md:text-xl tracking-wider mb-4">Established 1998 • CBSE Affiliated</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-[1.1] mb-6"
            >
              Where Every Child{' '}
              <span className="text-gold">Discovers</span>{' '}
              Their Potential
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="text-cream/80 text-base md:text-lg leading-relaxed mb-8 max-w-lg"
            >
              A distinguished institution committed to nurturing academic brilliance, moral integrity, and the holistic development of every learner.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/admissions"
                className="group inline-flex items-center justify-center gap-2 bg-maroon hover:bg-maroon-light text-cream px-7 py-3.5 rounded font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:shadow-maroon/30 hover:-translate-y-0.5"
              >
                Admissions Open 2025-26
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/academics"
                className="group inline-flex items-center justify-center gap-2 border-2 border-cream/30 hover:border-gold text-cream hover:text-gold px-7 py-3.5 rounded font-semibold text-sm uppercase tracking-wider transition-all duration-300"
              >
                Explore Academics
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-cream/50 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="w-5 h-8 border-2 border-cream/30 rounded-full flex justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-gold rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-navy relative -mt-1">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className={`py-8 md:py-10 px-4 md:px-6 text-center ${i < 3 ? 'border-r border-cream/10' : ''}`}>
                  <stat.icon className="mx-auto mb-3 text-gold" size={28} />
                  <div className="font-heading text-3xl md:text-4xl font-bold text-cream mb-1">{stat.number}</div>
                  <div className="text-cream/60 text-sm tracking-wide">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <img src="/images/classroom.jpg" alt="Students in classroom" className="rounded-lg shadow-xl w-full aspect-[4/3] object-cover" />
                <div className="absolute -bottom-6 -right-6 bg-navy text-cream p-6 rounded-lg shadow-lg hidden md:block">
                  <div className="font-heading text-3xl font-bold text-gold">25+</div>
                  <div className="text-sm text-cream/80">Years of<br/>Excellence</div>
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold/30 rounded-lg hidden md:block" />
              </div>
            </ScrollReveal>

            <div>
              <SectionHeading
                subtitle="About Our School"
                title="A Legacy of Academic Excellence & Holistic Growth"
                align="left"
              />
              <ScrollReveal delay={0.2}>
                <p className="text-slate leading-relaxed mb-4">
                  Founded in 1998, RPS Public School has grown from a modest institution to one of the most respected CBSE-affiliated schools in the region. Our campus, spread across 8 acres, provides a stimulating environment where students thrive academically and personally.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p className="text-slate leading-relaxed mb-8">
                  We believe that education extends far beyond textbooks. Our approach integrates rigorous academics with character building, creative expression, and physical development — preparing students to become responsible citizens and future leaders.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {[
                    { icon: Shield, label: 'Discipline & Values' },
                    { icon: Heart, label: 'Holistic Care' },
                    { icon: Lightbulb, label: 'Innovation' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-ivory p-3 rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center">
                        <item.icon size={18} className="text-maroon" />
                      </div>
                      <span className="text-sm font-semibold text-navy">{item.label}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.5}>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-maroon font-semibold text-sm uppercase tracking-wider hover:text-maroon-light transition-colors"
                >
                  Learn more about us
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Academics Preview */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Our Academics"
            title="Structured Learning for Every Stage"
            description="A comprehensive CBSE curriculum designed to challenge, inspire, and prepare students at every level of their educational journey."
          />
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {academics.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="group bg-white rounded-xl p-7 md:p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-cream-dark/50">
                  <div className={`w-14 h-14 rounded-xl ${item.color} flex items-center justify-center mb-5`}>
                    <item.icon size={26} />
                  </div>
                  <div className="text-xs font-semibold tracking-wider uppercase text-gold-dark mb-2">{item.grades}</div>
                  <h3 className="font-heading text-xl font-bold text-navy mb-3">{item.title}</h3>
                  <p className="text-slate text-sm leading-relaxed mb-5">{item.desc}</p>
                  <Link
                    to="/academics"
                    className="inline-flex items-center gap-1.5 text-maroon text-sm font-semibold group-hover:text-maroon-light transition-colors"
                  >
                    Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Our Facilities"
            title="World-Class Infrastructure"
            description="State-of-the-art facilities designed to support every aspect of student learning and development."
            light
          />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {facilities.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-navy-dark/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                    <div className="flex items-center gap-2 mb-1">
                      <item.icon size={18} className="text-gold" />
                      <h3 className="font-heading text-base md:text-lg font-semibold text-cream">{item.name}</h3>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="text-center mt-10">
              <Link
                to="/gallery"
                className="group inline-flex items-center gap-2 border-2 border-gold/40 hover:border-gold text-gold px-7 py-3 rounded font-semibold text-sm uppercase tracking-wider transition-all duration-300 hover:bg-gold/10"
              >
                View Full Gallery
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Testimonials"
            title="Voices of Our Community"
            description="Hear from parents, alumni, and community members who have experienced the RPS difference firsthand."
          />
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <div className="bg-white rounded-xl p-7 md:p-8 shadow-sm border border-cream-dark/50 h-full flex flex-col">
                  <Quote size={32} className="text-gold/30 mb-4" />
                  <p className="text-slate text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-cream-dark">
                    <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-gold font-heading font-bold text-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="font-semibold text-navy text-sm">{t.name}</div>
                      <div className="text-muted text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/campus-entrance.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-maroon-dark/90" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <span className="inline-block font-accent text-gold text-lg tracking-wider mb-3">Join Our Family</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-cream mb-5">
              Admissions Open for 2025-26
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-cream/80 text-lg mb-8 max-w-2xl mx-auto">
              Give your child the gift of a distinguished education. Limited seats available across all classes. Begin the admission process today.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/admissions"
                className="group inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-navy px-8 py-3.5 rounded font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                Apply Now
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 border-2 border-cream/30 hover:border-cream text-cream px-8 py-3.5 rounded font-semibold text-sm uppercase tracking-wider transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
