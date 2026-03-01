import { useState, type FormEvent } from 'react';
import { FileText, CheckCircle, Download, ArrowRight, ClipboardList, Calendar, UserCheck, AlertCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeading from '../components/SectionHeading';

const steps = [
  { icon: ClipboardList, title: 'Submit Application', desc: 'Complete the online application form with all required details. You may also collect a physical form from the school office.' },
  { icon: FileText, title: 'Document Verification', desc: 'Submit the required documents for verification. Our admissions team will review all submitted materials within 3 working days.' },
  { icon: Calendar, title: 'Interaction / Assessment', desc: 'Attend the scheduled interaction session. For Classes I and above, a written assessment in English, Mathematics, and General Awareness is conducted.' },
  { icon: UserCheck, title: 'Selection & Confirmation', desc: 'Selected candidates will be notified via email and SMS. Parents must confirm admission by paying the registration fee within the stipulated period.' },
];

const eligibility = [
  { class: 'Nursery', age: '3+ years as on 31st March', note: 'Birth certificate required' },
  { class: 'KG', age: '4+ years as on 31st March', note: 'Previous school report (if applicable)' },
  { class: 'Class I', age: '5+ years as on 31st March', note: 'KG completion certificate' },
  { class: 'Class II – VIII', age: 'Age appropriate', note: 'Previous class report card & TC' },
  { class: 'Class IX – XI', age: 'Age appropriate', note: 'Board marksheet, TC, and character certificate' },
];

const documents = [
  'Completed application form with recent passport-size photographs',
  'Birth certificate (original + photocopy)',
  'Aadhaar card of the student and both parents',
  'Previous school report card / marksheet',
  'Transfer certificate from the previous school',
  'Character certificate from the previous school',
  'Address proof (Aadhaar / Utility bill / Passport)',
  'Caste / Category certificate (if applicable)',
  'Medical fitness certificate',
];

const fees = [
  { item: 'Registration Fee', amount: '₹2,500', note: 'Non-refundable, one-time' },
  { item: 'Admission Fee', amount: '₹25,000', note: 'One-time, at the time of admission' },
  { item: 'Annual Charges', amount: '₹18,000', note: 'Payable annually in April' },
  { item: 'Tuition Fee (Monthly)', amount: '₹4,500 – ₹7,500', note: 'Varies by class' },
  { item: 'Transport Fee', amount: '₹2,000 – ₹4,000', note: 'Based on distance, monthly' },
  { item: 'Smart Class / Lab Fee', amount: '₹3,000', note: 'Annual' },
];

interface FormData {
  studentName: string;
  dob: string;
  gender: string;
  classApplied: string;
  parentName: string;
  email: string;
  phone: string;
  address: string;
  previousSchool: string;
  message: string;
}

const initialForm: FormData = {
  studentName: '', dob: '', gender: '', classApplied: '',
  parentName: '', email: '', phone: '', address: '',
  previousSchool: '', message: '',
};

export default function Admissions() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!form.studentName.trim()) errs.studentName = 'Student name is required';
    if (!form.dob) errs.dob = 'Date of birth is required';
    if (!form.gender) errs.gender = 'Please select gender';
    if (!form.classApplied) errs.classApplied = 'Please select a class';
    if (!form.parentName.trim()) errs.parentName = 'Parent/guardian name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Valid email is required';
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone)) errs.phone = 'Valid 10-digit mobile number required';
    if (!form.address.trim()) errs.address = 'Address is required';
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

  const handleChange = (field: keyof FormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-lg border text-sm transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy bg-white ${
      errors[field] ? 'border-red-400' : 'border-cream-dark'
    }`;

  return (
    <main>
      <PageHero
        title="Admissions"
        subtitle="Begin your child's journey with RPS"
        breadcrumbs={[{ label: 'Admissions' }]}
        bgImage="/images/campus-entrance.jpg"
      />

      {/* Process Steps */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="How to Apply"
            title="Admission Process"
            description="A straightforward four-step process designed to make your child's admission to RPS as smooth as possible."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div className="relative bg-white rounded-xl p-7 shadow-sm border border-cream-dark/50 h-full">
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-maroon text-cream flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-navy/10 flex items-center justify-center mb-4">
                    <step.icon size={26} className="text-navy" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy mb-2">{step.title}</h3>
                  <p className="text-slate text-sm leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Who Can Apply"
            title="Eligibility Criteria"
          />
          <ScrollReveal>
            <div className="bg-white rounded-xl shadow-sm border border-cream-dark/50 overflow-hidden">
              <div className="grid grid-cols-3 bg-navy text-cream text-sm font-semibold">
                <div className="px-6 py-4">Class</div>
                <div className="px-6 py-4">Age Requirement</div>
                <div className="px-6 py-4 hidden sm:block">Additional Note</div>
              </div>
              {eligibility.map((e, i) => (
                <div key={i} className={`grid grid-cols-3 text-sm ${i % 2 === 0 ? 'bg-white' : 'bg-cream/50'} border-t border-cream-dark/30`}>
                  <div className="px-6 py-4 font-semibold text-navy">{e.class}</div>
                  <div className="px-6 py-4 text-slate">{e.age}</div>
                  <div className="px-6 py-4 text-muted hidden sm:block">{e.note}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Documents */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <SectionHeading
                subtitle="Checklist"
                title="Required Documents"
                align="left"
              />
              <ScrollReveal delay={0.1}>
                <ul className="space-y-3">
                  {documents.map((doc, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-gold-dark shrink-0 mt-0.5" />
                      <span className="text-slate text-sm">{doc}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <button className="mt-8 group inline-flex items-center gap-2 bg-navy hover:bg-navy-light text-cream px-6 py-3 rounded font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                  <Download size={16} />
                  Download Prospectus (PDF)
                </button>
              </ScrollReveal>
            </div>
            <div>
              <SectionHeading
                subtitle="Fee Overview"
                title="Fee Structure"
                align="left"
              />
              <ScrollReveal delay={0.1}>
                <div className="space-y-3">
                  {fees.map((f, i) => (
                    <div key={i} className="flex items-center justify-between bg-white rounded-lg px-5 py-4 border border-cream-dark/50">
                      <div>
                        <div className="font-semibold text-navy text-sm">{f.item}</div>
                        <div className="text-muted text-xs">{f.note}</div>
                      </div>
                      <div className="font-heading text-lg font-bold text-maroon">{f.amount}</div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.3}>
                <p className="mt-4 text-muted text-xs leading-relaxed">
                  * Fees are indicative and subject to revision. Detailed fee structure will be provided upon admission confirmation. Sibling discount of 10% applicable on tuition fees.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-20 md:py-28 bg-navy">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <SectionHeading
            subtitle="Apply Online"
            title="Admission Application Form"
            description="Fill in the details below to begin the admission process. Our team will contact you within 2 working days."
            light
          />

          {submitted ? (
            <ScrollReveal>
              <div className="bg-cream rounded-xl p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-3">Application Submitted Successfully!</h3>
                <p className="text-slate mb-6">Thank you for your interest in RPS Public School. Our admissions team will review your application and contact you within 2 working days.</p>
                <button onClick={() => setSubmitted(false)} className="text-maroon font-semibold text-sm hover:text-maroon-light transition-colors">
                  Submit Another Application
                </button>
              </div>
            </ScrollReveal>
          ) : (
            <ScrollReveal>
              <form onSubmit={handleSubmit} className="bg-cream rounded-xl p-6 md:p-10">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Student Name */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Student’s Full Name *</label>
                    <input type="text" value={form.studentName} onChange={e => handleChange('studentName', e.target.value)} className={inputClass('studentName')} placeholder="Enter student's full name" />
                    {errors.studentName && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.studentName}</p>}
                  </div>
                  {/* DOB */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Date of Birth *</label>
                    <input type="date" value={form.dob} onChange={e => handleChange('dob', e.target.value)} className={inputClass('dob')} />
                    {errors.dob && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.dob}</p>}
                  </div>
                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Gender *</label>
                    <select value={form.gender} onChange={e => handleChange('gender', e.target.value)} className={inputClass('gender')}>
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.gender && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.gender}</p>}
                  </div>
                  {/* Class */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Class Applied For *</label>
                    <select value={form.classApplied} onChange={e => handleChange('classApplied', e.target.value)} className={inputClass('classApplied')}>
                      <option value="">Select Class</option>
                      {['Nursery', 'KG', 'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X', 'Class XI'].map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.classApplied && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.classApplied}</p>}
                  </div>
                  {/* Parent Name */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Parent / Guardian Name *</label>
                    <input type="text" value={form.parentName} onChange={e => handleChange('parentName', e.target.value)} className={inputClass('parentName')} placeholder="Enter parent's full name" />
                    {errors.parentName && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.parentName}</p>}
                  </div>
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Email Address *</label>
                    <input type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} className={inputClass('email')} placeholder="parent@example.com" />
                    {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.email}</p>}
                  </div>
                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Mobile Number *</label>
                    <input type="tel" value={form.phone} onChange={e => handleChange('phone', e.target.value)} className={inputClass('phone')} placeholder="10-digit mobile number" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.phone}</p>}
                  </div>
                  {/* Previous School */}
                  <div>
                    <label className="block text-sm font-semibold text-navy mb-1.5">Previous School</label>
                    <input type="text" value={form.previousSchool} onChange={e => handleChange('previousSchool', e.target.value)} className={inputClass('previousSchool')} placeholder="Name of previous school" />
                  </div>
                  {/* Address */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-1.5">Residential Address *</label>
                    <textarea value={form.address} onChange={e => handleChange('address', e.target.value)} className={`${inputClass('address')} resize-none`} rows={3} placeholder="Enter complete residential address" />
                    {errors.address && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12} />{errors.address}</p>}
                  </div>
                  {/* Message */}
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-semibold text-navy mb-1.5">Additional Information</label>
                    <textarea value={form.message} onChange={e => handleChange('message', e.target.value)} className={`${inputClass('message')} resize-none`} rows={3} placeholder="Any special requirements, sibling studying at RPS, etc." />
                  </div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-muted text-xs">Fields marked with * are mandatory</p>
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 bg-maroon hover:bg-maroon-light text-cream px-8 py-3.5 rounded font-bold text-sm uppercase tracking-wider transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                  >
                    Submit Application
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            </ScrollReveal>
          )}
        </div>
      </section>
    </main>
  );
}
