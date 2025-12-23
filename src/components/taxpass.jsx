import React, { useState, useEffect } from 'react';

// Icons as simple SVG components
const ShieldCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const Users = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

const Bot = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8"/>
    <rect width="16" height="12" x="4" y="8" rx="2"/>
    <path d="M2 14h2"/>
    <path d="M20 14h2"/>
    <path d="M15 13v2"/>
    <path d="M9 13v2"/>
  </svg>
);

const FileCheck = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <path d="m9 15 2 2 4-4"/>
  </svg>
);

const Phone = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MessageCircle = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const CheckCircle = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

const ArrowRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
);

const Star = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const Globe = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

const Calendar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
  </svg>
);

const Upload = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const ChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

const Menu = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
);

const X = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/>
    <line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);

export default function TaxPassWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    visaType: '',
    preferredContact: 'call'
  });

  const visaTypes = [
    'H-1B', 'H-4 / H-4 EAD', 'L-1 / L-2', 'F-1 / OPT / CPT', 
    'O-1', 'TN Visa', 'Green Card', 'US Citizen', 'Other'
  ];

  const services = [
    { title: 'US Federal Tax Filing', desc: 'Form 1040, 1040-NR with all schedules' },
    { title: 'State Tax Returns', desc: 'All 50 states covered' },
    { title: 'FBAR & FATCA', desc: 'Form 114, Form 8938 compliance' },
    { title: 'India ITR Filing', desc: 'ITR-1, ITR-2, ITR-3 for NRIs' },
    { title: 'DTAA Benefits', desc: 'Avoid double taxation' },
    { title: 'PFIC Reporting', desc: 'Form 8621 for mutual funds' },
    { title: 'Tax Amendments', desc: 'Fix previous year returns' },
    { title: 'Year-round Advisory', desc: 'Tax planning & consultation' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer, H-1B',
      text: 'Finally found a service that understands both US and India taxes! The dual review gave me so much confidence.',
      rating: 5
    },
    {
      name: 'Rahul Mehta',
      role: 'Product Manager, Green Card',
      text: 'The AI agents caught deductions I would have missed. Saved me over $3,000 on my returns!',
      rating: 5
    },
    {
      name: 'Ananya Krishnan',
      role: 'Data Scientist, L-1',
      text: 'Seamless experience from start to finish. They handled my complex stock options perfectly.',
      rating: 5
    }
  ];

  const faqs = [
    {
      q: 'What visa types do you support?',
      a: 'We support all visa types including H-1B, H-4, L-1, L-2, F-1/OPT/CPT, O-1, TN, Green Card holders, and US Citizens of Indian origin. Our CPAs are experts in immigration-related tax situations.'
    },
    {
      q: 'How does the 3-Layer Protection work?',
      a: 'Every return goes through: 1) First CPA review for accuracy, 2) Second CPA review for compliance, 3) AI Agents (Deduction Agent + Compliance Agent) scan for missed deductions and potential audit triggers. This ensures airtight returns.'
    },
    {
      q: 'Can you help with both US and India taxes?',
      a: 'Yes! We file US Federal, State returns AND India ITR for NRIs. We also help claim DTAA benefits to avoid double taxation and ensure you\'re compliant in both countries.'
    },
    {
      q: 'What documents do I need?',
      a: 'Typically: W-2, 1099s, previous year returns, passport, visa documents, India income documents (if any), foreign bank statements for FBAR. We\'ll send you a personalized checklist after signup.'
    },
    {
      q: 'What if I get audited?',
      a: 'We provide full audit support. Our CPAs will represent you, respond to IRS notices, and guide you through the entire process at no additional cost for returns we filed.'
    },
    {
      q: 'How long does filing take?',
      a: 'Most returns are completed within 3-5 business days after receiving all documents. Complex situations may take 7-10 days. We always file before deadlines!'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Our team will contact you within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-slate-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&display=swap');
        
        .font-display {
          font-family: 'Fraunces', serif;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #0F766E 0%, #0D9488 50%, #F59E0B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero-gradient {
          background: linear-gradient(135deg, #0F766E 0%, #0D9488 40%, #14B8A6 100%);
        }
        
        .card-hover {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -12px rgba(15, 118, 110, 0.25);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
          transition: all 0.3s ease;
        }
        
        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px -5px rgba(245, 158, 11, 0.4);
        }
        
        .btn-secondary {
          background: white;
          border: 2px solid #0F766E;
          color: #0F766E;
          transition: all 0.3s ease;
        }
        
        .btn-secondary:hover {
          background: #0F766E;
          color: white;
        }
        
        .floating {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .slide-in {
          animation: slideIn 0.8s ease-out forwards;
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .pattern-bg {
          background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }
        
        .trust-badge {
          background: linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%);
          backdrop-filter: blur(10px);
        }

        .protection-card {
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
        }

        .saffron-glow {
          box-shadow: 0 0 60px rgba(245, 158, 11, 0.3);
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-600 to-teal-700 flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="font-display text-2xl font-bold text-slate-900">TaxPass</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-slate-600 hover:text-teal-700 transition-colors font-medium">Services</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-teal-700 transition-colors font-medium">How It Works</a>
              <a href="#pricing" className="text-slate-600 hover:text-teal-700 transition-colors font-medium">Pricing</a>
              <a href="#faq" className="text-slate-600 hover:text-teal-700 transition-colors font-medium">FAQ</a>
              <a 
                href="#contact" 
                className="px-6 py-2.5 rounded-full text-white font-semibold flex items-center gap-2 transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
              >
                Get Started <ArrowRight />
              </a>
            </div>
            
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4">
            <div className="flex flex-col gap-4">
              <a href="#services" className="text-slate-600 hover:text-teal-700 py-2">Services</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-teal-700 py-2">How It Works</a>
              <a href="#pricing" className="text-slate-600 hover:text-teal-700 py-2">Pricing</a>
              <a href="#faq" className="text-slate-600 hover:text-teal-700 py-2">FAQ</a>
              <a 
                href="#contact" 
                className="px-6 py-3 rounded-full text-white font-semibold text-center"
                style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        className="pt-28 md:pt-36 pb-20 md:pb-32 relative overflow-hidden"
        style={{ 
          backgroundColor: '#0F766E',
          background: 'linear-gradient(135deg, #0F766E 0%, #0D9488 40%, #14B8A6 100%)'
        }}
      >
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full blur-3xl" style={{ background: 'rgba(251, 191, 36, 0.2)' }}></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full blur-3xl" style={{ background: 'rgba(94, 234, 212, 0.2)' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div 
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#FBBF24' }}></span>
                <span className="text-sm font-medium" style={{ color: '#ffffff' }}>Tax Season 2025 is Open!</span>
              </div>
              
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ color: '#ffffff' }}>
                US & India Taxes,<br />
                <span style={{ color: '#FBBF24' }}>Sorted.</span>
              </h1>
              
              <p className="text-xl mb-8 leading-relaxed max-w-xl" style={{ color: '#CCFBF1' }}>
                The only tax service built for Indians in America. Two CPAs review every return, then our AI agents ensure you never miss a deduction.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a 
                  href="#contact" 
                  className="px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2"
                  style={{ 
                    background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                    color: '#ffffff',
                    boxShadow: '0 0 60px rgba(245, 158, 11, 0.4)'
                  }}
                >
                  Start Your Return <ArrowRight />
                </a>
                <a 
                  href="#how-it-works" 
                  className="px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all"
                  style={{ 
                    background: 'rgba(255,255,255,0.1)',
                    color: '#ffffff',
                    border: '2px solid rgba(255,255,255,0.3)'
                  }}
                >
                  See How It Works
                </a>
              </div>
              
              <div className="flex flex-wrap gap-6 text-sm" style={{ color: '#ffffff' }}>
                <div className="flex items-center gap-2">
                  <CheckCircle />
                  <span>IRS Authorized e-File</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle />
                  <span>100% Accuracy Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle />
                  <span>Audit Support Included</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* 3-Layer Protection Visual */}
              <div className="bg-white rounded-3xl p-8 shadow-2xl relative">
                <div className="absolute -top-4 -right-4 bg-amber-400 text-slate-900 font-bold px-4 py-2 rounded-full text-sm">
                  3-Layer Protection
                </div>
                
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-6 text-center">
                  Every Return Goes Through
                </h3>
                
                <div className="space-y-4">
                  <div className="rounded-2xl p-5 border-2 border-teal-100 hover:shadow-md hover:-translate-y-0.5 transition-all" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' }}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 flex-shrink-0">
                        <Users />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">CPA Review #1</h4>
                        <p className="text-slate-600 text-sm">Expert reviews for accuracy & maximum deductions</p>
                      </div>
                      <span className="text-teal-600 font-bold text-lg">1</span>
                    </div>
                  </div>
                  
                  <div className="rounded-2xl p-5 border-2 border-teal-100 hover:shadow-md hover:-translate-y-0.5 transition-all" style={{ background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)' }}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 flex-shrink-0">
                        <ShieldCheck />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">CPA Review #2</h4>
                        <p className="text-slate-600 text-sm">Second pair of eyes for compliance & quality</p>
                      </div>
                      <span className="text-teal-600 font-bold text-lg">2</span>
                    </div>
                  </div>
                  
                  <div className="rounded-2xl p-5 border-2 border-amber-200 bg-amber-50 hover:shadow-md hover:-translate-y-0.5 transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 flex-shrink-0">
                        <Bot />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 mb-1">AI Agents Scan</h4>
                        <p className="text-slate-600 text-sm">Deduction Agent + Compliance Agent ensure airtight returns</p>
                      </div>
                      <span className="text-amber-600 font-bold text-lg">3</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                  <p className="text-slate-500 text-sm">Trusted by <span className="font-bold text-slate-900">2,500+</span> Indians across America</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                <ShieldCheck />
              </div>
              <div>
                <p className="font-bold text-slate-900">IRS Authorized</p>
                <p className="text-sm">e-File Provider</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                <FileCheck />
              </div>
              <div>
                <p className="font-bold text-slate-900">Licensed CPAs</p>
                <p className="text-sm">US & India Experts</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                <Globe />
              </div>
              <div>
                <p className="font-bold text-slate-900">10+ Years</p>
                <p className="text-sm">Serving NRIs</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-teal-700">
                4.9
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} />)}
                </div>
                <p className="text-sm">500+ Reviews</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-bold text-slate-900 mb-3">
              We Serve All Indian Visa Holders
            </h2>
            <p className="text-slate-600">Expert tax filing for every immigration status</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {['H-1B', 'H-4 / H-4 EAD', 'L-1 / L-2', 'F-1 / OPT', 'O-1 Visa', 'TN Visa', 'Green Card', 'US Citizens', 'B-1/B-2'].map((visa) => (
              <span key={visa} className="px-5 py-2.5 bg-white rounded-full border border-slate-200 text-slate-700 font-medium hover:border-teal-300 hover:bg-teal-50 transition-all cursor-default">
                {visa}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h2 className="font-display text-4xl font-bold text-slate-900 mt-3 mb-4">
              Complete Tax Solutions for<br />
              <span className="gradient-text">Indians in America</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              From US federal returns to India ITR filing, we handle it all so you stay compliant in both countries.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-teal-200 hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 mb-4">
                  <FileCheck />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
            <h2 className="font-display text-4xl font-bold text-slate-900 mt-3 mb-4">
              How TaxPass Works
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Get your taxes done in 4 simple steps. We make it as easy as ordering chai.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: <FileCheck />, title: 'Share Your Info', desc: 'Fill a quick form with your basic details and visa type' },
              { icon: <Calendar />, title: 'Book a Call', desc: 'Schedule a free consultation with our tax expert' },
              { icon: <Upload />, title: 'Upload Documents', desc: 'Securely upload W-2, 1099s and other tax docs' },
              { icon: <ShieldCheck />, title: 'Review & File', desc: 'We prepare, you review, we file. Done!' }
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="text-center">
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white mx-auto mb-5"
                    style={{ 
                      background: 'linear-gradient(to bottom right, #0D9488, #0F766E)',
                      boxShadow: '0 10px 25px -5px rgba(20, 184, 166, 0.3)'
                    }}
                  >
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 md:top-0 md:right-4 w-8 h-8 rounded-full bg-amber-400 text-slate-900 font-bold flex items-center justify-center text-sm">
                    {i + 1}
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{step.title}</h3>
                  <p className="text-slate-600">{step.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-teal-200 to-transparent -translate-x-8"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
            <h2 className="font-display text-4xl font-bold text-slate-900 mt-3 mb-4">
              Simple, All-Inclusive Pricing
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              No hidden fees. No surprises. Just honest pricing for quality service.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic */}
            <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 hover:shadow-xl transition-all">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">Essential</h3>
              <p className="text-slate-600 mb-6">For simple W-2 employees</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">$199</span>
                <span className="text-slate-500">/return</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Federal Tax Return', 'One State Return', 'W-2 Income Only', '3-Layer Protection', 'Audit Support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <span className="text-teal-600"><CheckCircle /></span>
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href="#contact" 
                className="w-full py-3 rounded-full font-semibold text-center block transition-all hover:bg-teal-700 hover:text-white"
                style={{ background: 'white', border: '2px solid #0F766E', color: '#0F766E' }}
              >
                Get Started
              </a>
            </div>
            
            {/* Pro - Featured */}
            <div className="rounded-3xl p-8 text-white relative transform md:-translate-y-4 shadow-2xl" style={{ background: 'linear-gradient(to bottom, #0F766E, #115E59)', boxShadow: '0 25px 50px -12px rgba(20, 184, 166, 0.3)' }}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 font-bold px-4 py-1.5 rounded-full text-sm">
                Most Popular
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">Professional</h3>
              <p className="text-teal-100 mb-6">For most H-1B & L-1 holders</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$399</span>
                <span className="text-teal-200">/return</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Essential', 'Multiple State Returns', 'Stock/RSU/ESPP Income', 'FBAR Filing', 'Rental Income', 'Crypto/Investments', 'India ITR (Add $149)'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-amber-400"><CheckCircle /></span>
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href="#contact" 
                className="w-full py-3 rounded-full font-bold text-center block transition-all hover:opacity-90"
                style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)', color: 'white' }}
              >
                Get Started
              </a>
            </div>
            
            {/* Premium */}
            <div className="bg-white rounded-3xl p-8 border-2 border-slate-200 hover:shadow-xl transition-all">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">Premium</h3>
              <p className="text-slate-600 mb-6">For complex situations</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-slate-900">$699</span>
                <span className="text-slate-500">/return</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Professional', 'Business Income (1099)', 'PFIC Reporting', 'FATCA Form 8938', 'US + India ITR', 'Year-round Advisory', 'Priority Support'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700">
                    <span className="text-teal-600"><CheckCircle /></span>
                    {item}
                  </li>
                ))}
              </ul>
              <a 
                href="#contact" 
                className="w-full py-3 rounded-full font-semibold text-center block transition-all hover:bg-teal-700 hover:text-white"
                style={{ background: 'white', border: '2px solid #0F766E', color: '#0F766E' }}
              >
                Get Started
              </a>
            </div>
          </div>
          
          <p className="text-center text-slate-500 mt-10">
            * All plans include 3-Layer Protection, Accuracy Guarantee, and Audit Support
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="font-display text-4xl font-bold text-slate-900 mt-3 mb-4">
              Loved by Indians Across America
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} />)}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white font-bold">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">{t.name}</p>
                    <p className="text-slate-500 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="font-display text-4xl font-bold text-slate-900 mt-3 mb-4">
              Common Questions
            </h2>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-slate-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-slate-900 pr-4">{faq.q}</span>
                  <span className={`text-slate-400 transform transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>
                    <ChevronDown />
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-slate-600 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section 
        id="contact" 
        className="py-20"
        style={{ 
          backgroundColor: '#0F766E',
          background: 'linear-gradient(135deg, #0F766E 0%, #0D9488 40%, #14B8A6 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6" style={{ color: '#ffffff' }}>
                Ready to File Your Taxes<br />
                <span style={{ color: '#FBBF24' }}>The Right Way?</span>
              </h2>
              <p className="text-lg mb-8 leading-relaxed" style={{ color: '#CCFBF1' }}>
                Fill out this quick form and our team will reach out within 24 hours. Or call/WhatsApp us directly.
              </p>
              
              <div className="space-y-4">
                <a 
                  href="tel:+14155551234" 
                  className="flex items-center gap-4 rounded-xl p-4 transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FBBF24', color: '#1e293b' }}>
                    <Phone />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#CCFBF1' }}>US Number</p>
                    <p className="font-semibold" style={{ color: '#ffffff' }}>+1 (415) 555-1234</p>
                  </div>
                </a>
                
                <a 
                  href="tel:+919876543210" 
                  className="flex items-center gap-4 rounded-xl p-4 transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FBBF24', color: '#1e293b' }}>
                    <Phone />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#CCFBF1' }}>India Number</p>
                    <p className="font-semibold" style={{ color: '#ffffff' }}>+91 98765 43210</p>
                  </div>
                </a>
                
                <a 
                  href="https://wa.me/14155551234" 
                  className="flex items-center gap-4 rounded-xl p-4 transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#22C55E', color: '#ffffff' }}>
                    <MessageCircle />
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#CCFBF1' }}>WhatsApp</p>
                    <p className="font-semibold" style={{ color: '#ffffff' }}>Chat with us</p>
                  </div>
                </a>
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 shadow-2xl">
              <h3 className="font-display text-2xl font-bold text-slate-900 mb-6">Get Started Today</h3>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Visa Type *</label>
                  <select
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all bg-white"
                    value={formData.visaType}
                    onChange={(e) => setFormData({...formData, visaType: e.target.value})}
                  >
                    <option value="">Select your visa type</option>
                    {visaTypes.map((visa) => (
                      <option key={visa} value={visa}>{visa}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Contact Method</label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contact"
                        value="call"
                        checked={formData.preferredContact === 'call'}
                        onChange={(e) => setFormData({...formData, preferredContact: e.target.value})}
                        className="w-4 h-4 text-teal-600"
                      />
                      <span className="text-slate-700">Call me</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contact"
                        value="whatsapp"
                        checked={formData.preferredContact === 'whatsapp'}
                        onChange={(e) => setFormData({...formData, preferredContact: e.target.value})}
                        className="w-4 h-4 text-teal-600"
                      />
                      <span className="text-slate-700">WhatsApp</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="contact"
                        value="email"
                        checked={formData.preferredContact === 'email'}
                        onChange={(e) => setFormData({...formData, preferredContact: e.target.value})}
                        className="w-4 h-4 text-teal-600"
                      />
                      <span className="text-slate-700">Email</span>
                    </label>
                  </div>
                </div>
                
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}
                >
                  Submit & Get Started <ArrowRight />
                </button>
                
                <p className="text-center text-slate-500 text-sm">
                  We'll contact you within 24 hours. No spam, promise!
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <span className="font-display text-2xl font-bold text-white">TaxPass</span>
              </div>
              <p className="text-sm leading-relaxed">
                The trusted tax filing service for Indians in America. US & India taxes, sorted.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">US Tax Filing</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">India ITR Filing</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">FBAR & FATCA</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Tax Amendments</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Our CPAs</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Refund Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm">© 2025 TaxPass. All rights reserved.</p>
            <div className="flex items-center gap-6 text-sm">
              <span className="flex items-center gap-2">
                <ShieldCheck /> IRS Authorized e-File Provider
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/14155551234"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform z-50"
      >
        <MessageCircle />
      </a>
    </div>
  );
}