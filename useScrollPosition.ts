import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, Bus, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialForm: ContactForm = { name: '', email: '', phone: '', subject: '', message: '' };

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['RPS Public School', 'Plot No. 7, Sector 12', 'Dwarka, New Delhi – 110078'],
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    lines: ['+91 98765 43210 (Admissions)', '+91 11 2567 8900 (Office)', '+91 11 2567 8901 (Fax)'],
  },
  {
    icon: Mail,
    title: 'Email',
    lines: ['info@rpspublicschool.edu.in', 'admissions@rpspublicschool.edu.in', 'principal@rpspublicschool.edu.in'],
  },
  {
    icon: Clock,
    title: 'Office Hours',
    lines: ['Monday – Friday: 8:00 AM – 3:00 PM', 'Saturday: 8:00 AM – 12:30 PM', 'Sunday & Public Holidays: Closed'],
  },
];

const transportRoutes = [
  { route: 'Route 1', areas: 'Janakpuri, Vikaspuri, Tilak Nagar', timing: '6:45 AM' },
  { route: 'Route 2', areas: 'Palam, Bijwasan, Mahavir Enclave', timing: '6:50 AM' },
  { route: 'Route 3', areas: 'Najafgarh, Dwarka Mor, Uttam Nagar', timing: '6:40 AM' },
  { route: 'Route 4', areas: 'Dwarka Sec 1-10, Palam Vihar', timing: '7:00 AM' },
  { route: 'Route 5', areas: 'Vasant Kunj, R.K. Puram, Saket', timing: '6:30 AM' },
  { route: 'Route 6', areas: 'Gurgaon Sec 1-23, DLF Phase 1-3', timing: '6:20 AM' },
];

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: Partial<ContactForm> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) errs.phone = 'Valid 10-digit mobile number required';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setForm(initialForm);
      setErrors({});
    }
  };

  const handleChange = (field: keyof ContactForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const inputClass = (field: keyof ContactForm) =>
    `w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy bg-white ${
      errors[field] ? 'border-red-400' : 'border-cream-dark'
    }`;

  return (
    <main>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Contact Info Cards */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Get in Touch"
            title="We're Here to Help"
            description="Whether you have questions about admissions, academics, or anything else, our team is ready to assist you."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-cream-dark/50 h-full">
                  <div className="w-12 h-12 rounded-lg bg-navy/10 flex items-center justify-center mb-4">
                    <info.icon size={22} className="text-navy" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-navy mb-3">{info.title}</h3>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-slate text-sm leading-relaxed">{line}</p>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map & Form */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            {/* Map */}
            <ScrollReveal>
              <div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-4">Find Us on the Map</h3>
                <div className="rounded-xl overflow-hidden shadow-lg border border-cream-dark/50 aspect-[4/3]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.5!2d77.0319!3d28.5921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM1JzMxLjYiTiA3N8KwMDEnNTQuOCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="RPS Public School Location"
                  />
                </div>
                <p className="mt-3 text-muted text-sm">
                  Located in Sector 12, Dwarka — easily accessible via Dwarka Sector 12 Metro Station (Blue Line). Ample parking available for visitors.
                </p>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.2}>
              <div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-4">Send Us a Message</h3>
                {submitted ? (
                  <div className="bg-white rounded-xl p-10 text-center border border-cream-dark/50">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle size={32} className="text-green-600" />
                    </div>
                    <h4 className="font-heading text-xl font-bold text-navy mb-3">Message Sent!</h4>
                    <p className="text-slate mb-6">Thank you for reaching out. We'll respond within 24 hours.</p>
                    <button onClick={() => setSubmitted(false)} className="text-maroon font-semibold text-sm hover:text-maroon-light transition-colors">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-navy mb-1.5">Your Name *</label>
                        <input type="text" value={form.name} onChange={e => handleChange('name', e.target.value)} className={inputClass('name')} placeholder="Full name" />
                        {errors.name && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-navy mb-1.5">Email *</label>
                        <input type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} className={inputClass('email')} placeholder="your@email.com" />
                        {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-navy mb-1.5">Phone *</label>
                        <input type="tel" value={form.phone} onChange={e => handleChange('phone', e.target.value)} className={inputClass('phone')} placeholder="10-digit number" />
                        {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-navy mb-1.5">Subject *</label>
                        <input type="text" value={form.subject} onChange={e => handleChange('subject', e.target.value)} className={inputClass('subject')} placeholder="What is this regarding?" />
                        {errors.subject && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.subject}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-navy mb-1.5">Message *</label>
                      <textarea value={form.message} onChange={e => handleChange('message', e.target.value)} className={`${inputClass('message')} resize-none`} rows={5} placeholder="Write your message here..." />
                      {errors.message && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-cream px-8 py-3.5 rounded font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                    >
                      Send Message
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Transport */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="School Transport"
            title="Bus Routes & Timings"
            description="Our fleet of GPS-tracked, air-conditioned buses covers major areas across Delhi and Gurgaon, ensuring safe and comfortable travel for students."
          />
          <ScrollReveal>
            <div className="bg-white rounded-xl shadow-sm border border-cream-dark/50 overflow-hidden">
              <div className="grid grid-cols-4 bg-navy text-cream text-sm font-semibold">
                <div className="px-5 py-4">Route</div>
                <div className="px-5 py-4 col-span-2">Areas Covered</div>
                <div className="px-5 py-4">Pickup Time</div>
              </div>
              {transportRoutes.map((r, i) => (
                <div key={i} className={`grid grid-cols-4 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'} border-t border-cream-dark/30`}>
                  <div className="px-5 py-4 font-semibold text-navy flex items-center gap-2">
                    <Bus size={14} className="text-maroon" />
                    {r.route}
                  </div>
                  <div className="px-5 py-4 text-slate col-span-2">{r.areas}</div>
                  <div className="px-5 py-4 text-navy font-medium">{r.timing}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-6 bg-gold/10 border border-gold/20 rounded-lg p-5 flex items-start gap-3">
              <Bus size={20} className="text-gold-dark shrink-0 mt-0.5" />
              <div className="text-sm text-slate">
                <strong className="text-navy">Transport Enquiries:</strong> For detailed route maps, fee structure, and new route requests, please contact our Transport Department at <strong>+91 98765 43211</strong> or email <strong>transport@rpspublicschool.edu.in</strong>. All buses are equipped with GPS tracking, CCTV cameras, and a female attendant.
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
