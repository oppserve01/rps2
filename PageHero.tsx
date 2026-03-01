import { Link } from 'react-router-dom';
import { BookOpen, FlaskConical, GraduationCap, Calculator, Globe, Palette, Code, Microscope, Languages, Music, Dumbbell, ArrowRight, CheckCircle, Award, TrendingUp } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const wings = [
  {
    title: 'Primary Wing',
    grades: 'Classes I – V',
    icon: BookOpen,
    color: 'maroon',
    img: '/images/classroom.jpg',
    desc: 'The Primary Wing at RPS is designed to be a warm, nurturing space where young learners take their first steps towards academic and personal growth. Our experienced educators employ activity-based learning, storytelling, and hands-on experiments to make every lesson engaging and meaningful.',
    highlights: [
      'Activity-based and experiential learning methodology',
      'Dedicated play areas and creative expression zones',
      'Introduction to computers and digital literacy from Class III',
      'Regular parent-teacher interaction and progress reports',
      'Special emphasis on reading, writing, and numeracy skills',
      'Integrated value education and environmental awareness',
    ],
  },
  {
    title: 'Middle Wing',
    grades: 'Classes VI – VIII',
    icon: FlaskConical,
    color: 'navy',
    img: '/images/lab.jpg',
    desc: 'The Middle Wing serves as a critical bridge between foundational learning and advanced academics. Students are encouraged to explore subjects in greater depth, develop research skills, and participate in inter-school competitions that build confidence and leadership.',
    highlights: [
      'Subject-specialist teachers for each discipline',
      'Hands-on laboratory sessions in Physics, Chemistry, and Biology',
      'Introduction to foreign languages (French / German)',
      'Project-based learning and collaborative assignments',
      'Participation in Olympiads, quiz competitions, and science fairs',
      'Structured career awareness and aptitude assessment',
    ],
  },
  {
    title: 'Senior Secondary',
    grades: 'Classes IX – XII',
    icon: GraduationCap,
    color: 'gold-dark',
    img: '/images/computer-lab.jpg',
    desc: 'The Senior Secondary Wing prepares students for board examinations, competitive entrance tests, and the challenges of higher education. With specialised streams in Science, Commerce, and Humanities, students receive focused mentorship tailored to their aspirations.',
    highlights: [
      'Streams: Science (PCM/PCB), Commerce, Humanities',
      'Dedicated board exam preparation and mock test series',
      'JEE, NEET, and CUET preparatory coaching integrated',
      'Career counselling and university application guidance',
      'Research projects and internship opportunities',
      'Advanced laboratories and technology-enabled classrooms',
    ],
  },
];

const subjects = [
  { name: 'Mathematics', icon: Calculator },
  { name: 'Science', icon: Microscope },
  { name: 'English', icon: Languages },
  { name: 'Hindi', icon: Languages },
  { name: 'Social Studies', icon: Globe },
  { name: 'Computer Science', icon: Code },
  { name: 'Art & Craft', icon: Palette },
  { name: 'Music & Dance', icon: Music },
  { name: 'Physical Education', icon: Dumbbell },
  { name: 'French / German', icon: Globe },
  { name: 'Environmental Studies', icon: Globe },
  { name: 'Moral Science', icon: BookOpen },
];

const methodology = [
  { title: 'Interactive Classrooms', desc: 'Smart boards, multimedia presentations, and digital tools make every lesson interactive and engaging.' },
  { title: 'Experiential Learning', desc: 'Field trips, laboratory experiments, and real-world projects connect classroom theory to practical application.' },
  { title: 'Collaborative Projects', desc: 'Group assignments and peer learning foster teamwork, communication, and leadership skills.' },
  { title: 'Personalised Attention', desc: 'Small class sizes and regular assessments ensure every student receives the guidance they need to excel.' },
];

const achievements = [
  { stat: '98.5%', label: 'Class XII Pass Rate (2024)' },
  { stat: '15', label: 'Students Scored 95%+ in Boards' },
  { stat: '42', label: 'National/State Level Awards' },
  { stat: '8', label: 'Students Selected for IITs/AIIMS' },
];

export default function Academics() {
  return (
    <main>
      <PageHero
        title="Academics"
        subtitle="A curriculum designed to inspire and challenge"
        breadcrumbs={[{ label: 'Academics' }]}
        bgImage="/images/classroom.jpg"
      />

      {/* Overview */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Academic Excellence"
            title="A Comprehensive CBSE Curriculum"
            description="Our academic programme is built on the CBSE framework, enhanced with innovative teaching practices and supplementary programmes that prepare students for success in an increasingly competitive world."
          />
          <div className="grid lg:grid-cols-3 gap-4 mt-10">
            {achievements.map((a, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 text-center shadow-sm border border-cream-dark/50">
                  <div className="font-heading text-3xl md:text-4xl font-bold text-maroon mb-1">{a.stat}</div>
                  <div className="text-slate text-sm">{a.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wings */}
      {wings.map((wing, i) => (
        <section key={i} className={`py-20 md:py-28 ${i % 2 === 0 ? 'bg-ivory' : 'bg-cream'}`}>
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${i % 2 !== 0 ? 'lg:[direction:rtl]' : ''}`}>
              <ScrollReveal direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="relative lg:[direction:ltr]">
                  <img src={wing.img} alt={wing.title} className="rounded-xl shadow-xl w-full aspect-[4/3] object-cover" />
                  <div className={`absolute -bottom-4 ${i % 2 === 0 ? '-right-4' : '-left-4'} bg-${wing.color} text-cream p-5 rounded-lg shadow-lg hidden md:flex items-center gap-3`} style={{ backgroundColor: wing.color === 'maroon' ? '#7b1e3a' : wing.color === 'navy' ? '#0f1b3d' : '#a88a3a' }}>
                    <wing.icon size={24} />
                    <div>
                      <div className="font-heading text-lg font-bold">{wing.title}</div>
                      <div className="text-sm opacity-80">{wing.grades}</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
              <div className="lg:[direction:ltr]">
                <ScrollReveal>
                  <span className="inline-block font-accent text-lg tracking-wider text-maroon mb-2">{wing.grades}</span>
                  <h3 className="font-heading text-3xl md:text-4xl font-bold text-navy mb-4">{wing.title}</h3>
                </ScrollReveal>
                <ScrollReveal delay={0.1}>
                  <p className="text-slate leading-relaxed mb-6">{wing.desc}</p>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <ul className="space-y-3">
                    {wing.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle size={18} className="text-gold-dark shrink-0 mt-0.5" />
                        <span className="text-slate text-sm">{h}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Subjects */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Subjects Offered"
            title="A Broad Spectrum of Learning"
            description="From core academics to creative arts, our curriculum covers a wide range of subjects to nurture diverse talents and interests."
            light
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {subjects.map((s, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="group bg-navy-light/50 border border-cream/10 rounded-xl p-5 text-center hover:bg-cream/10 hover:border-gold/30 transition-all duration-400">
                  <s.icon size={28} className="mx-auto mb-3 text-gold group-hover:scale-110 transition-transform" />
                  <span className="text-cream text-sm font-medium">{s.name}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Our Approach"
            title="Teaching Methodology"
            description="We employ a blend of traditional and modern pedagogical approaches to create an engaging, effective learning experience."
          />
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            {methodology.map((m, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div className="bg-white rounded-xl p-7 shadow-sm border border-cream-dark/50 hover:shadow-lg transition-shadow duration-400">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold-dark font-heading font-bold text-sm">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy">{m.title}</h3>
                  </div>
                  <p className="text-slate text-sm leading-relaxed">{m.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Examination Pattern */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <SectionHeading
                subtitle="Assessment"
                title="Examination Pattern"
                align="left"
              />
              <ScrollReveal delay={0.1}>
                <p className="text-slate leading-relaxed mb-6">
                  Our assessment system follows the CBSE Continuous and Comprehensive Evaluation (CCE) pattern, ensuring a balanced evaluation of academic knowledge, practical skills, and co-curricular participation.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <div className="space-y-4">
                  {[
                    { title: 'Periodic Tests', desc: 'Three periodic tests per session to track ongoing progress and identify areas for improvement.' },
                    { title: 'Half-Yearly Examination', desc: 'Comprehensive mid-year assessment covering the first half of the syllabus.' },
                    { title: 'Annual Examination', desc: 'End-of-year examination covering the complete syllabus with CBSE-pattern question papers.' },
                    { title: 'Internal Assessment', desc: 'Projects, assignments, practicals, and class participation contributing to the overall grade.' },
                  ].map((item, j) => (
                    <div key={j} className="flex items-start gap-4 bg-white rounded-lg p-4 border border-cream-dark/50">
                      <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center shrink-0">
                        <Award size={18} className="text-navy" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-navy text-sm mb-1">{item.title}</h4>
                        <p className="text-slate text-sm">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right">
              <div className="bg-navy rounded-xl p-8 md:p-10 text-cream">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp size={28} className="text-gold" />
                  <h3 className="font-heading text-2xl font-bold">Academic Achievements</h3>
                </div>
                <div className="space-y-5">
                  {[
                    'Consistent 98%+ pass rate in CBSE Class XII examinations',
                    '15 students scored above 95% aggregate in 2024 boards',
                    'School topper secured 99.2% in Class XII (Science)',
                    '8 students selected for IITs and AIIMS in 2024',
                    '42 national and state-level awards in academics and sports',
                    'District champions in CBSE Science Exhibition for 3 consecutive years',
                    '100% pass rate in Class X boards with distinction',
                  ].map((item, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle size={16} className="text-gold shrink-0 mt-0.5" />
                      <span className="text-cream/80 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-maroon">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-4">Ready to Join RPS?</h2>
            <p className="text-cream/80 mb-8">Admissions are now open for the 2025-26 academic session across all classes.</p>
            <Link
              to="/admissions"
              className="group inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy px-8 py-3.5 rounded font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Apply for Admission
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
