import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const AboutTrust = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [activeAlgorithmStep, setActiveAlgorithmStep] = useState(0);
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

  const teamMembers = [
    {
      name: 'Sarah Chen',
      role: 'CEO & Co-Founder',
      bio: 'Former VP of Engineering at LinkedIn. 15+ years in HR tech.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&auto=format'
    },
    {
      name: 'Marcus Thompson',
      role: 'CTO & Co-Founder',
      bio: 'Ex-Google AI researcher. PhD in Machine Learning from Stanford.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Chief Product Officer',
      bio: 'Built products at Stripe and Figma. Passionate about UX.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&auto=format'
    },
    {
      name: 'David Kim',
      role: 'VP of Engineering',
      bio: 'Scaled engineering teams at Uber. Systems architecture expert.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&auto=format'
    }
  ];

  const milestones = [
    { year: '2021', title: 'Founded', description: 'HireAI was born from a vision to make hiring fair and efficient.' },
    { year: '2022', title: 'Seed Round', description: 'Raised $5M to build our core AI matching technology.' },
    { year: '2023', title: 'Series A', description: '$25M raised. 500+ companies using our platform.' },
    { year: '2024', title: 'Today', description: '10,000+ successful hires. Expanding globally.' }
  ];

  const algorithmSteps = [
    {
      title: 'Data Collection',
      icon: 'Database',
      description: 'We gather job requirements and candidate profiles through structured intake forms, ensuring we capture both hard skills and soft preferences.',
      details: ['Skills taxonomy mapping', 'Experience verification', 'Culture fit parameters', 'Salary expectations']
    },
    {
      title: 'AI Analysis',
      icon: 'Brain',
      description: 'Our proprietary NLP models analyze and understand the nuances of both job descriptions and candidate profiles.',
      details: ['Semantic skill matching', 'Experience relevance scoring', 'Potential assessment', 'Bias detection & removal']
    },
    {
      title: 'Smart Matching',
      icon: 'Sparkles',
      description: 'We generate match scores based on multiple dimensions, not just keyword matching.',
      details: ['Multi-factor scoring', 'Cultural alignment', 'Growth potential', 'Team dynamics fit']
    },
    {
      title: 'Continuous Learning',
      icon: 'RefreshCcw',
      description: 'Every hire outcome feeds back into our models, making recommendations better over time.',
      details: ['Outcome tracking', 'Success pattern recognition', 'Model refinement', 'Personalized insights']
    }
  ];

  const privacyPrinciples = [
    {
      icon: 'Shield',
      title: 'Data Minimization',
      description: 'We only collect data essential for matching. Nothing more, nothing less.'
    },
    {
      icon: 'Lock',
      title: 'Encryption Everywhere',
      description: 'AES-256 encryption for data at rest, TLS 1.3 for data in transit.'
    },
    {
      icon: 'Eye',
      title: 'Transparency',
      description: 'Clear visibility into what data we have and how it\'s used.'
    },
    {
      icon: 'UserX',
      title: 'Right to Deletion',
      description: 'Request complete data deletion anytime. We comply within 24 hours.'
    },
    {
      icon: 'Server',
      title: 'No Third-Party Sharing',
      description: 'Your data is never sold or shared with advertisers.'
    },
    {
      icon: 'FileCheck',
      title: 'Regular Audits',
      description: 'Annual third-party security audits and penetration testing.'
    }
  ];

  const complianceBadges = [
    { name: 'SOC 2 Type II', icon: 'ShieldCheck' },
    { name: 'GDPR Compliant', icon: 'Globe' },
    { name: 'CCPA Compliant', icon: 'FileText' },
    { name: 'ISO 27001', icon: 'Award' }
  ];

  const testimonials = [
    {
      quote: "HireAI transformed our hiring process. We reduced time-to-hire by 60% while improving candidate quality. The AI matching is incredibly accurate.",
      author: 'Jennifer Walsh',
      role: 'VP of People',
      company: 'TechCorp',
      companyLogo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop&auto=format',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&auto=format',
      metric: '60%',
      metricLabel: 'Faster Hiring'
    },
    {
      quote: "As a candidate, I was matched with my dream job in 2 weeks. The screening process was respectful of my time and actually understood my skills.",
      author: 'Michael Chen',
      role: 'Senior Engineer',
      company: 'Now at ScaleUp',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&auto=format',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&auto=format',
      metric: '2 weeks',
      metricLabel: 'To Dream Job'
    },
    {
      quote: "The transparency around how the algorithm works gave us confidence. We know our candidates are being evaluated fairly, which aligns with our DEI goals.",
      author: 'Priya Sharma',
      role: 'Head of Talent',
      company: 'InnovateLab',
      companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop&auto=format',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&auto=format',
      metric: '95%',
      metricLabel: 'Retention Rate'
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Successful Hires' },
    { value: '500+', label: 'Partner Companies' },
    { value: '70%', label: 'Faster Time-to-Hire' },
    { value: '94%', label: 'Satisfaction Rate' }
  ];

  return (
    <div className="min-h-screen text-white font-sans">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section
        id="hero"
        ref={(el) => (sectionRefs.current.hero = el)}
        className="relative pt-32 pb-16 md:pt-40 md:pb-24"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Icon name="Heart" className="w-4 h-4 text-[#10B981]" />
              <span className="text-sm text-white/80">Built on Trust & Transparency</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Making Hiring{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                Fair, Fast & Human
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              We believe the right match changes everything. Our mission is to connect great talent with great opportunities through AI that's transparent, unbiased, and effective.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: `${index * 100 + 400}ms` }}
                >
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section
        id="story"
        ref={(el) => (sectionRefs.current.story = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 ${visibleSections.story ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our{' '}
                <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                  Story
                </span>
              </h2>

              <div className="space-y-4 text-white/70 leading-relaxed">
                <p>
                  HireAI was founded in 2021 by a team of engineers, data scientists, and HR veterans who experienced firsthand the frustrations of traditional hiring—both as employers and candidates.
                </p>
                <p>
                  We saw talented people overlooked because their resumes didn't have the right keywords. We saw companies miss out on great hires because their processes were too slow. And we saw bias, both conscious and unconscious, affecting outcomes.
                </p>
                <p>
                  We built HireAI to fix this. Our AI doesn't just match keywords—it understands skills, potential, and fit. It's designed to be fair, fast, and transparent, giving everyone a better chance at finding the right match.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                {milestones.map((milestone, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ${visibleSections.story ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <GlassCard className="p-4 text-center min-w-[140px]">
                      <div className="text-xl font-bold text-[#5E6AD2]">{milestone.year}</div>
                      <div className="text-sm font-medium text-white">{milestone.title}</div>
                    </GlassCard>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-300 ${visibleSections.story ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <GlassCard className="p-6">
                <div className="relative rounded-xl overflow-hidden mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=500&fit=crop&auto=format"
                    alt="HireAI team collaboration"
                    className="w-full h-64 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x500/1a1a2e/eaeaea?text=Team';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                <h3 className="text-lg font-bold text-white mb-4">Our Leadership</h3>
                <div className="grid grid-cols-2 gap-4">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + member.name.charAt(0);
                        }}
                      />
                      <div>
                        <div className="font-medium text-white text-sm">{member.name}</div>
                        <div className="text-xs text-white/60">{member.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#5E6AD2]/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#0EA5E9]/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Algorithm Overview Section */}
      <section
        id="algorithm"
        ref={(el) => (sectionRefs.current.algorithm = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.algorithm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Our{' '}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                Algorithm Works
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Transparency is core to our values. Here's exactly how we match candidates with opportunities.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              {algorithmSteps.map((step, index) => (
                <div
                  key={index}
                  className={`transition-all duration-700 ${visibleSections.algorithm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <button
                    onClick={() => setActiveAlgorithmStep(index)}
                    className={`w-full text-left transition-all duration-300`}
                  >
                    <GlassCard
                      className={`p-5 ${activeAlgorithmStep === index ? 'border-[#5E6AD2] bg-white/10' : ''}`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${activeAlgorithmStep === index ? 'bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9]' : 'bg-white/10'}`}>
                          <Icon name={step.icon} className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-[#5E6AD2] font-medium">Step {index + 1}</span>
                          </div>
                          <h3 className="text-lg font-bold text-white">{step.title}</h3>
                          {activeAlgorithmStep === index && (
                            <p className="text-sm text-white/60 mt-2">{step.description}</p>
                          )}
                        </div>
                        <Icon
                          name={activeAlgorithmStep === index ? 'ChevronDown' : 'ChevronRight'}
                          className="w-5 h-5 text-white/50 flex-shrink-0"
                        />
                      </div>
                    </GlassCard>
                  </button>
                </div>
              ))}
            </div>

            <div
              className={`transition-all duration-1000 delay-300 ${visibleSections.algorithm ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <GlassCard className="p-6 sticky top-32">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center">
                    <Icon name={algorithmSteps[activeAlgorithmStep].icon} className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-[#5E6AD2] font-medium">Step {activeAlgorithmStep + 1} of 4</div>
                    <h3 className="text-xl font-bold text-white">{algorithmSteps[activeAlgorithmStep].title}</h3>
                  </div>
                </div>

                <p className="text-white/70 mb-6">{algorithmSteps[activeAlgorithmStep].description}</p>

                <div className="space-y-3">
                  {algorithmSteps[activeAlgorithmStep].details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="w-6 h-6 rounded-lg bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                        <Icon name="Check" className="w-3 h-3 text-[#10B981]" />
                      </div>
                      <span className="text-sm text-white/80">{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2 text-sm text-white/50">
                    <Icon name="Info" className="w-4 h-4" />
                    <span>Our models are regularly audited for fairness and accuracy</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Security Section */}
      <section
        id="privacy"
        ref={(el) => (sectionRefs.current.privacy = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.privacy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Privacy &{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#0EA5E9] bg-clip-text text-transparent">
                Security First
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Your data is yours. We protect it with enterprise-grade security and give you complete control.
            </p>
          </div>

          <div
            className={`transition-all duration-1000 ${visibleSections.privacy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-8 mb-8">
              <div className="flex flex-wrap justify-center gap-6 mb-8">
                {complianceBadges.map((badge, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/10"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#10B981]/20 flex items-center justify-center">
                      <Icon name={badge.icon} className="w-5 h-5 text-[#10B981]" />
                    </div>
                    <span className="font-medium text-white">{badge.name}</span>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {privacyPrinciples.map((principle, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ${visibleSections.privacy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="p-5 bg-white/5 rounded-2xl border border-white/10 h-full hover:bg-white/10 transition-colors duration-300">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 flex items-center justify-center mb-4">
                        <Icon name={principle.icon} className="w-6 h-6 text-[#5E6AD2]" />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2">{principle.title}</h3>
                      <p className="text-sm text-white/60">{principle.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid md:grid-cols-2 gap-6">
              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#5E6AD2]/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="Scale" className="w-6 h-6 text-[#5E6AD2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Bias-Free by Design</h3>
                    <p className="text-sm text-white/60 mb-4">
                      Our AI is trained to evaluate skills and potential, not demographics. We remove identifying information during screening and regularly audit our models for fairness.
                    </p>
                    <Link to="/bias-report" className="inline-flex items-center gap-2 text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors">
                      Read our bias report
                      <Icon name="ExternalLink" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="FileText" className="w-6 h-6 text-[#10B981]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">Data Processing Agreement</h3>
                    <p className="text-sm text-white/60 mb-4">
                      For enterprise customers, we offer custom DPAs that align with your compliance requirements. We're flexible and transparent about data handling.
                    </p>
                    <Link to="/dpa" className="inline-flex items-center gap-2 text-sm text-[#10B981] hover:text-[#0EA5E9] transition-colors">
                      Download DPA template
                      <Icon name="Download" className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        ref={(el) => (sectionRefs.current.testimonials = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.testimonials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                Industry Leaders
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our customers and candidates say.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${visibleSections.testimonials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <GlassCard className="p-6 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20">
                      <div className="text-xl font-bold bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                        {testimonial.metric}
                      </div>
                      <div className="text-xs text-white/60">{testimonial.metricLabel}</div>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="Star" className="w-4 h-4 text-[#F59E0B] fill-current" />
                    ))}
                  </div>

                  <blockquote className="text-white/80 italic flex-grow mb-6">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + testimonial.author.charAt(0);
                      }}
                    />
                    <div>
                      <div className="font-semibold text-white">{testimonial.author}</div>
                      <div className="text-sm text-white/60">{testimonial.role}</div>
                      <div className="text-xs text-white/40">{testimonial.company}</div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section
        id="cta"
        ref={(el) => (sectionRefs.current.cta = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`transition-all duration-1000 ${visibleSections.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-8 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#10B981]/20" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                  <Icon name="MessageCircle" className="w-4 h-4 text-[#0EA5E9]" />
                  <span className="text-sm text-white/80">We'd love to hear from you</span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Have Questions?{' '}
                  <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                    Let's Talk
                  </span>
                </h2>

                <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto">
                  Whether you're an employer looking to transform your hiring, a candidate seeking opportunities, or just curious about our technology—we're here to help.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/contact"
                    className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Icon name="Mail" className="w-5 h-5" />
                    Contact Us
                    <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link
                    to="/demo"
                    className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon name="Play" className="w-5 h-5" />
                    Request Demo
                  </Link>
                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-white/50">
                  <a href="mailto:hello@hireai.com" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Icon name="Mail" className="w-4 h-4" />
                    hello@hireai.com
                  </a>
                  <a href="tel:+1-888-HIRE-AI" className="flex items-center gap-2 hover:text-white transition-colors">
                    <Icon name="Phone" className="w-4 h-4" />
                    1-888-HIRE-AI
                  </a>
                  <span className="flex items-center gap-2">
                    <Icon name="MapPin" className="w-4 h-4" />
                    San Francisco, CA
                  </span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutTrust;