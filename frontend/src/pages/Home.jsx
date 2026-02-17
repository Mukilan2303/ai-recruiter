import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const Home = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [activeFaq, setActiveFaq] = useState(null);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const valueProps = [
    {
      icon: 'Bot',
      title: 'End-to-End AI Agency',
      description: 'Our AI handles everything from job posting optimization to final candidate selection, reducing your time-to-hire by 70%.',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]',
    },
    {
      icon: 'Brain',
      title: 'Deep Preference Learning',
      description: 'Our models learn your unique hiring patterns and team culture to surface candidates who truly fit your organization.',
      gradient: 'from-[#0EA5E9] to-[#06B6D4]',
    },
    {
      icon: 'Search',
      title: 'Automated Sourcing',
      description: 'AI-powered sourcing across 50+ platforms, identifying passive candidates others miss with precision targeting.',
      gradient: 'from-[#10B981] to-[#059669]',
    },
    {
      icon: 'RefreshCcw',
      title: 'Reusable AI Screening',
      description: 'Build once, use forever. Our screening models improve with each hire and adapt to your evolving needs.',
      gradient: 'from-[#F59E0B] to-[#EF4444]',
    },
  ];

  const howItWorks = [
    {
      step: '01',
      title: 'Define Your Ideal',
      description: 'Share your requirements and let AI understand the nuances of your perfect candidate.',
      icon: 'Target',
    },
    {
      step: '02',
      title: 'AI Sources & Screens',
      description: 'Our models search, analyze, and rank candidates across the entire talent ecosystem.',
      icon: 'Cpu',
    },
    {
      step: '03',
      title: 'Review & Interview',
      description: 'Get AI-generated insights and recommended questions for each shortlisted candidate.',
      icon: 'Users',
    },
    {
      step: '04',
      title: 'Hire with Confidence',
      description: 'Make data-driven decisions with predictive success scores and cultural fit analysis.',
      icon: 'CheckCircle2',
    },
  ];

  const trustLogos = [
    { name: 'TechCorp', icon: 'Building2' },
    { name: 'InnovateLab', icon: 'Lightbulb' },
    { name: 'ScaleUp', icon: 'TrendingUp' },
    { name: 'FutureTech', icon: 'Rocket' },
    { name: 'DataDriven', icon: 'BarChart3' },
    { name: 'CloudFirst', icon: 'Cloud' },
  ];

  const testimonials = [
    {
      quote: "HireAI reduced our time-to-hire from 45 days to just 12. The quality of candidates is exceptional.",
      author: 'Sarah Chen',
      role: 'VP of People',
      company: 'TechCorp',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format',
    },
    {
      quote: "The AI screening is incredibly accurate. It understands our culture better than our previous recruiters.",
      author: 'Marcus Johnson',
      role: 'CTO',
      company: 'ScaleUp',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
    },
    {
      quote: "We've made 50 hires through HireAI with a 95% retention rate. It's transformed our recruiting.",
      author: 'Emily Rodriguez',
      role: 'Head of Talent',
      company: 'InnovateLab',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format',
    },
  ];

  const faqs = [
    {
      question: 'How does HireAI differ from traditional ATS systems?',
      answer: 'Unlike traditional ATS that simply stores and filters resumes, HireAI actively sources, screens, and ranks candidates using advanced machine learning. It learns from your hiring decisions to continuously improve recommendations.',
    },
    {
      question: 'Is my company data secure?',
      answer: 'Absolutely. We use enterprise-grade encryption, SOC 2 Type II compliance, and GDPR-compliant data handling. Your candidate and company data is never shared or used to train models for other customers.',
    },
    {
      question: 'How long does it take to see results?',
      answer: 'Most customers see qualified candidates within 48 hours of posting a role. Our AI starts learning your preferences immediately and improves with each interaction.',
    },
    {
      question: 'Can HireAI integrate with our existing tools?',
      answer: 'Yes! We offer native integrations with all major HRIS, ATS, and calendar systems. Our API also allows custom integrations for enterprise needs.',
    },
    {
      question: 'What if the AI makes a biased recommendation?',
      answer: 'Our models are trained with fairness constraints and regularly audited for bias. We provide transparency reports and allow you to adjust weighting factors to align with your DEI goals.',
    },
  ];

  const stats = [
    { value: '70%', label: 'Faster Time-to-Hire' },
    { value: '3x', label: 'More Qualified Candidates' },
    { value: '95%', label: 'Retention Rate' },
    { value: '50+', label: 'Platform Integrations' },
  ];

  return (
    <div className="min-h-screen text-white font-sans">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section
        id="hero"
        ref={(el) => (sectionRefs.current.hero = el)}
        className="relative min-h-screen flex items-center pt-24"
      >
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div
              className={`transition-all duration-1000 ${
                visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
                <Icon name="Sparkles" className="w-4 h-4 text-[#5E6AD2]" />
                <span className="text-sm text-white/80">AI-Native Recruiting Platform</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Hire Perfectly,{' '}
                <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                  Every Time
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl">
                Experience the future of recruitment. Our AI doesn't just match resumes—it understands talent, culture, and potential to deliver perfect hires consistently.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  to="/employers"
                  className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  For Employers
                  <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/candidates"
                  className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  For Candidates
                  <Icon name="User" className="w-5 h-5" />
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ${
                      visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-300 ${
                visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <GlassCard className="p-6 md:p-8">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
                    alt="AI-powered recruitment dashboard"
                    className="w-full h-auto rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Dashboard';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-[#10B981] rounded-full animate-pulse" />
                      <span className="text-sm text-white/90">AI analyzing 1,247 candidates...</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white/5 rounded-xl p-3 border border-white/10">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9]" />
                        <div className="text-xs text-white/60">Match {95 - i * 5}%</div>
                      </div>
                      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#10B981] to-[#0EA5E9] rounded-full"
                          style={{ width: `${95 - i * 5}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#5E6AD2]/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#0EA5E9]/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section
        id="valueprops"
        ref={(el) => (sectionRefs.current.valueprops = el)}
        className="py-24 md:py-32 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.valueprops ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Why Companies Choose{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                HireAI
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Our AI-native platform transforms every step of your recruiting process, delivering results that traditional methods simply can't match.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {valueProps.map((prop, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleSections.valueprops ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <GlassCard className="p-8 h-full group">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${prop.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon name={prop.icon} className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4 text-white">{prop.title}</h3>
                  <p className="text-white/60 leading-relaxed">{prop.description}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section
        id="howitworks"
        ref={(el) => (sectionRefs.current.howitworks = el)}
        className="py-24 md:py-32 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.howitworks ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              How{' '}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                HireAI
              </span>{' '}
              Works
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Four simple steps to revolutionize your hiring process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleSections.howitworks ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <GlassCard className="p-6 h-full relative overflow-hidden group">
                  <div className="absolute top-4 right-4 text-6xl font-bold text-white/5 group-hover:text-white/10 transition-colors duration-300">
                    {item.step}
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 border border-white/10 flex items-center justify-center mb-4">
                      <Icon name={item.icon} className="w-6 h-6 text-[#5E6AD2]" />
                    </div>
                    <div className="text-sm text-[#5E6AD2] font-semibold mb-2">Step {item.step}</div>
                    <h3 className="text-lg font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section
        id="trust"
        ref={(el) => (sectionRefs.current.trust = el)}
        className="py-24 md:py-32 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.trust ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Trusted by{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#0EA5E9] bg-clip-text text-transparent">
                Industry Leaders
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Join hundreds of forward-thinking companies already transforming their hiring.
            </p>
          </div>

          {/* Company Logos */}
          <div
            className={`grid grid-cols-3 md:grid-cols-6 gap-6 mb-16 transition-all duration-1000 ${
              visibleSections.trust ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {trustLogos.map((logo, index) => (
              <GlassCard
                key={index}
                className="p-6 flex flex-col items-center justify-center aspect-square"
                hover={true}
              >
                <Icon name={logo.icon} className="w-8 h-8 text-white/40 mb-2" />
                <span className="text-sm text-white/60">{logo.name}</span>
              </GlassCard>
            ))}
          </div>

          {/* Testimonials */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleSections.trust ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150 + 300}ms` }}
              >
                <GlassCard className="p-6 h-full flex flex-col">
                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="Star" className="w-5 h-5 text-[#F59E0B] fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-white/80 mb-6 flex-grow italic">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=User';
                      }}
                    />
                    <div>
                      <div className="font-semibold text-white">{testimonial.author}</div>
                      <div className="text-sm text-white/60">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        ref={(el) => (sectionRefs.current.cta = el)}
        className="py-24 md:py-32 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`transition-all duration-1000 ${
              visibleSections.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <GlassCard className="p-8 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#0EA5E9]/20" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                  <Icon name="Zap" className="w-4 h-4 text-[#F59E0B]" />
                  <span className="text-sm text-white/80">Start hiring smarter today</span>
                </div>

                <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
                  Ready to Transform{' '}
                  <br className="hidden md:block" />
                  <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                    Your Hiring?
                  </span>
                </h2>

                <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
                  Join thousands of companies using AI to find, screen, and hire the best talent. Get started in minutes.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/employers"
                    className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Icon name="Building2" className="w-5 h-5" />
                    For Employers
                    <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link
                    to="/candidates"
                    className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                  >
                    <Icon name="User" className="w-5 h-5" />
                    For Candidates
                  </Link>
                </div>

                <p className="mt-8 text-sm text-white/40">
                  No credit card required • Free 14-day trial • Cancel anytime
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        ref={(el) => (sectionRefs.current.faq = el)}
        className="py-24 md:py-32 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              visibleSections.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                Questions
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Everything you need to know about HireAI.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleSections.faq ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <GlassCard className="overflow-hidden" hover={false}>
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors duration-300"
                  >
                    <span className="font-semibold text-white pr-4">{faq.question}</span>
                    <Icon
                      name={activeFaq === index ? 'ChevronUp' : 'ChevronDown'}
                      className="w-5 h-5 text-white/60 flex-shrink-0 transition-transform duration-300"
                    />
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      activeFaq === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-6 text-white/60 leading-relaxed">{faq.answer}</div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;