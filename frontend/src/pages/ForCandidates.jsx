import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const ForCandidates = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [activePrivacyTab, setActivePrivacyTab] = useState(0);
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

  const screeningBenefits = [
    {
      icon: 'RefreshCcw',
      title: 'Screen Once, Use Forever',
      description: 'Complete your AI screening one time. Your verified skills and preferences travel with you to every application.',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]'
    },
    {
      icon: 'Brain',
      title: 'AI That Learns You',
      description: 'Our AI builds a deep understanding of your strengths, preferences, and career goals to find truly fitting roles.',
      gradient: 'from-[#0EA5E9] to-[#06B6D4]'
    },
    {
      icon: 'TrendingUp',
      title: 'Better Matches Over Time',
      description: 'Each interaction improves your profile. The more you use HireAI, the better your job matches become.',
      gradient: 'from-[#10B981] to-[#059669]'
    },
    {
      icon: 'Clock',
      title: 'Skip Repetitive Steps',
      description: 'No more filling out the same forms. Your screening artifacts auto-populate applications instantly.',
      gradient: 'from-[#F59E0B] to-[#EF4444]'
    }
  ];

  const screeningSteps = [
    {
      step: '01',
      title: 'Complete Your Profile',
      description: 'Answer AI-guided questions about your experience, skills, and what you want in your next role.',
      icon: 'User',
      duration: '15 min'
    },
    {
      step: '02',
      title: 'AI Skill Assessment',
      description: 'Take adaptive assessments that accurately measure your abilities without wasting your time.',
      icon: 'Brain',
      duration: '20-30 min'
    },
    {
      step: '03',
      title: 'Preference Mapping',
      description: 'Define your ideal role, culture, compensation, and growth opportunities.',
      icon: 'Heart',
      duration: '10 min'
    },
    {
      step: '04',
      title: 'Get Matched',
      description: 'Receive curated job matches that truly fit who you are and what you want.',
      icon: 'Sparkles',
      duration: 'Instant'
    }
  ];

  const privacyFeatures = [
    {
      icon: 'Lock',
      title: 'Data Ownership',
      description: 'You own your data completely. Download, modify, or delete it anytime with one click.',
      details: [
        'Full data export in standard formats',
        'Complete deletion within 24 hours',
        'No data sold to third parties',
        'Transparent data usage logs'
      ]
    },
    {
      icon: 'Eye',
      title: 'Visibility Controls',
      description: 'Choose exactly who sees your profile and what information they can access.',
      details: [
        'Hide from specific companies',
        'Control what employers see',
        'Anonymous browsing mode',
        'Selective information sharing'
      ]
    },
    {
      icon: 'Shield',
      title: 'Bias Protection',
      description: 'Our AI is designed to evaluate you fairly, focusing on skills and potential.',
      details: [
        'Demographic-blind screening',
        'Regular bias audits',
        'Transparent scoring criteria',
        'Appeals process available'
      ]
    },
    {
      icon: 'Bell',
      title: 'Communication Preferences',
      description: 'Control how and when employers can contact you. No spam, ever.',
      details: [
        'Opt-in contact requests',
        'Customizable notifications',
        'Do-not-disturb scheduling',
        'Easy unsubscribe from all'
      ]
    }
  ];

  const successStories = [
    {
      name: 'Alex Thompson',
      role: 'Senior Software Engineer',
      company: 'TechCorp',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format',
      quote: 'I completed my AI screening once and got matched with 5 companies that actually fit what I wanted. Landed my dream job in 2 weeks instead of the usual 3-month grind.',
      stat: '2 weeks',
      statLabel: 'to hired',
      improvement: '6x faster'
    },
    {
      name: 'Priya Sharma',
      role: 'Product Manager',
      company: 'InnovateLab',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format',
      quote: 'The AI understood that I wanted remote work with a collaborative culture. Every match felt personally curated. No more applying to hundreds of jobs blindly.',
      stat: '100%',
      statLabel: 'match rate',
      improvement: 'Perfect fit'
    },
    {
      name: 'Marcus Chen',
      role: 'Data Scientist',
      company: 'DataDriven',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&auto=format',
      quote: 'Switching careers seemed daunting until HireAI identified my transferable skills. The screening showed employers exactly how my finance background translates to data science.',
      stat: '40%',
      statLabel: 'salary increase',
      improvement: 'Career change'
    },
    {
      name: 'Sarah Williams',
      role: 'UX Designer',
      company: 'DesignStudio',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format',
      quote: 'As someone returning to work after a break, I was nervous. HireAI focused on my skills, not my gap. I received interview requests from companies that truly valued what I bring.',
      stat: '8',
      statLabel: 'interviews',
      improvement: 'In first week'
    }
  ];

  const stats = [
    { value: '500K+', label: 'Candidates Screened' },
    { value: '89%', label: 'Interview Rate' },
    { value: '3.2x', label: 'Faster Job Search' },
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
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 ${visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
                <Icon name="User" className="w-4 h-4 text-[#10B981]" />
                <span className="text-sm text-white/80">For Candidates</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Your Skills,{' '}
                <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                  Understood
                </span>
                <br />Once and Forever
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl">
                Complete one AI screening that captures who you really are. Get matched with jobs that actually fit—no more endless applications and generic rejections.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/screening"
                  className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Start Your AI Screen
                  <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/how-it-works"
                  className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  <Icon name="Play" className="w-5 h-5" />
                  See How It Works
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ${visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-white/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-300 ${visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <GlassCard className="p-6">
                <div className="relative rounded-xl overflow-hidden mb-6">
                  <img
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop&auto=format"
                    alt="Candidate using HireAI"
                    className="w-full h-48 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Candidate';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-[#10B981] rounded-full animate-pulse" />
                      <span className="text-sm text-white">AI Screening Active</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center">
                        <Icon name="Code" className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-white">Technical Skills</div>
                        <div className="text-xs text-white/60">12 skills verified</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-[92%] bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full" />
                      </div>
                      <span className="text-sm font-bold text-[#10B981]">92%</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#06B6D4] flex items-center justify-center">
                        <Icon name="Heart" className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-white">Culture Fit</div>
                        <div className="text-xs text-white/60">Preferences mapped</div>
                      </div>
                    </div>
                    <Icon name="Check" className="w-5 h-5 text-[#10B981]" />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center">
                        <Icon name="Briefcase" className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-white">Job Matches</div>
                        <div className="text-xs text-white/60">Ready for you</div>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-[#5E6AD2]/20 text-[#5E6AD2] rounded-lg text-sm font-bold">23</span>
                  </div>
                </div>
              </GlassCard>

              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#5E6AD2]/30 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#10B981]/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Screening Explainer */}
      <section
        id="screening"
        ref={(el) => (sectionRefs.current.screening = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.screening ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              One Screen,{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                Unlimited Opportunities
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Your AI screening creates a living profile that improves with every interaction, making each job search better than the last.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {screeningBenefits.map((benefit, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${visibleSections.screening ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <GlassCard className="p-6 h-full group hover:scale-[1.02] transition-transform duration-300">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={benefit.icon} className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{benefit.description}</p>
                </GlassCard>
              </div>
            ))}
          </div>

          {/* Screening Process Steps */}
          <div
            className={`transition-all duration-1000 delay-300 ${visibleSections.screening ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-6 md:p-10">
              <div className="text-center mb-8">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Your Screening Journey</h3>
                <p className="text-white/60">Complete in under an hour, benefit forever</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {screeningSteps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="text-center">
                      <div className="relative inline-block mb-4">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 border border-white/20 flex items-center justify-center">
                          <Icon name={step.icon} className="w-8 h-8 text-[#5E6AD2]" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center text-xs font-bold text-white">
                          {step.step.replace('0', '')}
                        </div>
                      </div>
                      <h4 className="font-bold text-white mb-2">{step.title}</h4>
                      <p className="text-sm text-white/60 mb-3">{step.description}</p>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 text-xs text-white/70">
                        <Icon name="Clock" className="w-3 h-3" />
                        {step.duration}
                      </span>
                    </div>
                    {index < screeningSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-8 left-full w-full">
                        <div className="h-0.5 w-full bg-gradient-to-r from-[#5E6AD2]/50 to-transparent" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Privacy Assurances */}
      <section
        id="privacy"
        ref={(el) => (sectionRefs.current.privacy = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.privacy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Your Data,{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#0EA5E9] bg-clip-text text-transparent">
                Your Control
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              We built HireAI with privacy-first principles. You decide who sees what, always.
            </p>
          </div>

          <div
            className={`transition-all duration-1000 ${visibleSections.privacy ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-6 md:p-8">
              <div className="flex flex-wrap gap-3 mb-8">
                {privacyFeatures.map((feature, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePrivacyTab(index)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activePrivacyTab === index
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    <Icon name={feature.icon} className="w-4 h-4" />
                    {feature.title}
                  </button>
                ))}
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center">
                      <Icon name={privacyFeatures[activePrivacyTab].icon} className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white">{privacyFeatures[activePrivacyTab].title}</h3>
                  </div>
                  <p className="text-lg text-white/70 mb-6">{privacyFeatures[activePrivacyTab].description}</p>
                  
                  <div className="space-y-3">
                    {privacyFeatures[activePrivacyTab].details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="w-6 h-6 rounded-full bg-[#10B981]/20 flex items-center justify-center flex-shrink-0">
                          <Icon name="Check" className="w-3 h-3 text-[#10B981]" />
                        </div>
                        <span className="text-white/80">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop&auto=format"
                    alt="Privacy and security"
                    className="w-full h-64 object-cover rounded-2xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Privacy';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center gap-2 text-white">
                      <Icon name="ShieldCheck" className="w-5 h-5 text-[#10B981]" />
                      <span className="font-medium">GDPR & CCPA Compliant</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section
        id="stories"
        ref={(el) => (sectionRefs.current.stories = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.stories ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Real People,{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                Real Success
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Join thousands of candidates who found their perfect role through HireAI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {successStories.map((story, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${visibleSections.stories ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <GlassCard className="p-6 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white/20"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/200x200/5E6AD2/ffffff?text=' + story.name.charAt(0);
                      }}
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-white">{story.name}</h4>
                      <p className="text-sm text-white/60">{story.role} at {story.company}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold bg-gradient-to-r from-[#10B981] to-[#0EA5E9] bg-clip-text text-transparent">
                        {story.stat}
                      </div>
                      <div className="text-xs text-white/50">{story.statLabel}</div>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Icon key={star} name="Star" className="w-4 h-4 text-[#F59E0B] fill-current" />
                    ))}
                  </div>

                  <blockquote className="text-white/80 italic mb-4 leading-relaxed">
                    "{story.quote}"
                  </blockquote>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-[#10B981]/20 text-[#10B981] rounded-full text-xs font-medium">
                      {story.improvement}
                    </span>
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
                  <Icon name="Sparkles" className="w-4 h-4 text-[#F59E0B]" />
                  <span className="text-sm text-white/80">Free to get started</span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Ready to Find Jobs{' '}
                  <br className="hidden md:block" />
                  <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                    That Actually Fit?
                  </span>
                </h2>

                <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto">
                  Complete your AI screening once and unlock a world of opportunities matched to who you really are. No more applications into the void.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Link
                    to="/screening"
                    className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Icon name="Zap" className="w-5 h-5" />
                    Start Your AI Screen
                    <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link
                    to="/login"
                    className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon name="LogIn" className="w-5 h-5" />
                    Sign In
                  </Link>
                </div>

                <div className="flex flex-wrap justify-center gap-6 text-sm text-white/50">
                  <div className="flex items-center gap-2">
                    <Icon name="Check" className="w-4 h-4 text-[#10B981]" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Check" className="w-4 h-4 text-[#10B981]" />
                    <span>Takes under 1 hour</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Check" className="w-4 h-4 text-[#10B981]" />
                    <span>100% free for candidates</span>
                  </div>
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

export default ForCandidates;