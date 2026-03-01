import { Link } from 'react-router-dom';
import { Target, Eye, BookOpen, Heart, Shield, Users, Lightbulb, Globe, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const timeline = [
  { year: '1998', title: 'Foundation Year', desc: 'RPS Public School was established with a vision to provide quality education accessible to all. Starting with just 120 students and 12 teachers in a modest building.' },
  { year: '2003', title: 'CBSE Affiliation', desc: 'Received full affiliation from the Central Board of Secondary Education, marking a significant milestone in our journey towards academic excellence.' },
  { year: '2008', title: 'Campus Expansion', desc: 'Inaugurated the new 8-acre campus with state-of-the-art science laboratories, a digital library, and a 600-seat auditorium.' },
  { year: '2012', title: 'Sports Complex', desc: 'Opened the multi-sport complex featuring an Olympic-size swimming pool, indoor badminton courts, and a full-size football field.' },
  { year: '2016', title: 'Digital Transformation', desc: 'Launched the Smart Classroom Initiative with interactive boards, 1:1 tablet program for senior classes, and a fully equipped computer science wing.' },
  { year: '2020', title: 'Resilience & Innovation', desc: 'Successfully transitioned to hybrid learning during the pandemic, ensuring uninterrupted education for all 3,000+ students.' },
  { year: '2024', title: 'Silver Jubilee', desc: 'Celebrating 25 years of educational excellence with the launch of the Innovation Hub and international student exchange programme.' },
];

const values = [
  { icon: BookOpen, title: 'Academic Rigour', desc: 'We uphold the highest standards of academic excellence, encouraging intellectual curiosity and a lifelong love for learning.' },
  { icon: Heart, title: 'Compassion', desc: 'Empathy and kindness form the bedrock of our community. We nurture students who care deeply about the world around them.' },
  { icon: Shield, title: 'Integrity', desc: 'Honesty and ethical conduct are non-negotiable. We build character that stands firm in the face of challenges.' },
  { icon: Users, title: 'Inclusivity', desc: 'Every student, regardless of background, is valued and supported. Diversity strengthens our community and broadens perspectives.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'We embrace change and encourage creative thinking, preparing students to solve tomorrow\'s problems with confidence.' },
  { icon: Globe, title: 'Global Citizenship', desc: 'Our students are prepared to be responsible citizens of the world, with awareness and respect for diverse cultures and ideas.' },
];

export default function About() {
  return (
    <main>
      <PageHero
        title="About Us"
        subtitle="A legacy of excellence since 1998"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Introduction */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <SectionHeading
                subtitle="Our Story"
                title="Building Futures, One Student at a Time"
                align="left"
              />
              <ScrollReveal delay={0.2}>
                <p className="text-slate leading-relaxed mb-5">
                  RPS Public School was founded in 1998 by the Ram Prakash Singh Educational Trust with a singular mission: to provide world-class education that is rooted in Indian values while embracing a global outlook. What began as a small institution with 120 students has grown into one of the most respected schools in the National Capital Region.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p className="text-slate leading-relaxed mb-5">
                  Spread across a sprawling 8-acre campus in Sector 12, Dwarka, our school is home to over 3,000 students from diverse backgrounds. Our CBSE-affiliated curriculum is complemented by a rich tapestry of co-curricular activities, sports programmes, and community initiatives that shape well-rounded individuals.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.4}>
                <p className="text-slate leading-relaxed">
                  Over the past quarter-century, RPS has produced countless distinguished alumni who have excelled in fields ranging from medicine and engineering to arts and public service. Our commitment to nurturing not just scholars but responsible citizens remains as strong today as it was on the day of our founding.
                </p>
              </ScrollReveal>
            </div>
            <ScrollReveal direction="right">
              <div className="relative">
                <img src="/images/campus-entrance.jpg" alt="RPS Campus" className="rounded-xl shadow-xl w-full aspect-[4/3] object-cover" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gold/10 rounded-xl -z-10 hidden md:block" />
                <div className="absolute -top-4 -right-4 w-32 h-32 border-2 border-maroon/20 rounded-xl hidden md:block" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <ScrollReveal>
              <div className="bg-white rounded-xl p-8 md:p-10 shadow-sm border border-cream-dark/50 h-full">
                <div className="w-16 h-16 rounded-xl bg-navy/10 flex items-center justify-center mb-6">
                  <Target size={30} className="text-navy" />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-4">Our Mission</h3>
                <p className="text-slate leading-relaxed mb-4">
                  To provide a stimulating and supportive learning environment that empowers every student to achieve academic excellence, develop strong moral character, and acquire the skills necessary to become responsible, contributing members of a global society.
                </p>
                <p className="text-slate leading-relaxed">
                  We are committed to fostering intellectual curiosity, creativity, and critical thinking through innovative teaching methodologies, a comprehensive curriculum, and a culture of continuous improvement.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-xl p-8 md:p-10 shadow-sm border border-cream-dark/50 h-full">
                <div className="w-16 h-16 rounded-xl bg-maroon/10 flex items-center justify-center mb-6">
                  <Eye size={30} className="text-maroon" />
                </div>
                <h3 className="font-heading text-2xl md:text-3xl font-bold text-navy mb-4">Our Vision</h3>
                <p className="text-slate leading-relaxed mb-4">
                  To be recognised as a centre of educational excellence that inspires lifelong learning, cultivates leadership, and prepares students to navigate the complexities of the 21st century with confidence, compassion, and integrity.
                </p>
                <p className="text-slate leading-relaxed">
                  We envision a school where every child discovers their unique potential, where tradition meets innovation, and where the pursuit of knowledge is celebrated as the highest endeavour.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            <ScrollReveal className="lg:col-span-2">
              <div className="relative">
                <img src="/images/principal.jpg" alt="Principal" className="rounded-xl shadow-lg w-full aspect-[3/4] object-cover" />
                <div className="mt-5 text-center">
                  <h4 className="font-heading text-xl font-bold text-navy">Dr. Kavita Mehta</h4>
                  <p className="text-maroon font-medium text-sm">Principal, RPS Public School</p>
                  <p className="text-muted text-xs mt-1">M.A., M.Ed., Ph.D. (Education)</p>
                </div>
              </div>
            </ScrollReveal>
            <div className="lg:col-span-3">
              <SectionHeading
                subtitle="From the Principal's Desk"
                title="A Message of Commitment"
                align="left"
              />
              <ScrollReveal delay={0.2}>
                <div className="space-y-4 text-slate leading-relaxed">
                  <p>
                    Dear Parents and Students,
                  </p>
                  <p>
                    It gives me immense pride to lead an institution that has, for over 25 years, remained steadfast in its commitment to excellence. At RPS Public School, we understand that education is not merely the transfer of knowledge from teacher to student — it is the transformation of young minds into thoughtful, capable, and compassionate individuals.
                  </p>
                  <p>
                    Our dedicated faculty, many of whom have been with us for over a decade, bring not only expertise but genuine passion to the classroom. They serve as mentors, guides, and role models, ensuring that every child receives the attention and encouragement they deserve.
                  </p>
                  <p>
                    As we look to the future, we remain committed to evolving with the times while preserving the values that define us. Our recent investments in technology, the arts, and sports infrastructure reflect our belief that a truly educated person is one who excels in multiple dimensions.
                  </p>
                  <p>
                    I invite you to visit our campus, meet our team, and experience the RPS difference for yourself. Together, let us nurture the leaders of tomorrow.
                  </p>
                  <p className="font-accent text-xl text-navy italic mt-6">
                    "Education is the most powerful weapon which you can use to change the world."
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Our Journey"
            title="Milestones That Define Us"
            light
          />
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gold/20 md:-translate-x-[1px]" />
            {timeline.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className={`relative flex items-start gap-6 md:gap-0 mb-10 last:mb-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 top-1 w-3 h-3 rounded-full bg-gold border-2 border-navy -translate-x-1/2 z-10" />
                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                    <span className="inline-block font-heading text-2xl font-bold text-gold mb-1">{item.year}</span>
                    <h4 className="font-heading text-lg font-semibold text-cream mb-2">{item.title}</h4>
                    <p className="text-cream/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Our Core Values"
            title="The Principles We Stand By"
            description="These six pillars guide every decision we make, every lesson we teach, and every interaction within our community."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {values.map((v, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group bg-white rounded-xl p-7 shadow-sm border border-cream-dark/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
                  <div className="w-12 h-12 rounded-lg bg-maroon/10 flex items-center justify-center mb-4 group-hover:bg-maroon/20 transition-colors">
                    <v.icon size={22} className="text-maroon" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy mb-2">{v.title}</h3>
                  <p className="text-slate text-sm leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-maroon">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-cream mb-4">Experience the RPS Difference</h2>
            <p className="text-cream/80 mb-8 max-w-xl mx-auto">Schedule a campus visit and see firsthand why families trust us with their children's future.</p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy px-8 py-3.5 rounded font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              Schedule a Visit
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
