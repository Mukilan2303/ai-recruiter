import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [visibleSections, setVisibleSections] = useState({});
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

  const steps = [
    {
      id: 1,
      title: 'Intake',
      subtitle: 'Define Your Perfect Candidate',
      icon: 'ClipboardList',
      color: 'from-[#5E6AD2] to-[#7C3AED]',
      description: 'Start by telling us exactly what you need. Our intelligent intake form captures role requirements, team dynamics, company culture, and success metrics. The AI analyzes patterns from thousands of successful hires to help refine your criteria.',
      features: ['Smart job description generation', 'Skills taxonomy mapping', 'Culture fit parameters', 'Salary benchmarking'],
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&auto=format'
    },
    {
      id: 2,
      title: 'AI Sourcing',
      subtitle: 'Discover Hidden Talent',
      icon: 'Search',
      color: 'from-[#0EA5E9] to-[#06B6D4]',
      description: 'Our AI scours 50+ platforms, professional networks, and databases to find candidates you would never discover manually. It identifies passive candidates, analyzes career trajectories, and predicts who might be open to new opportunities.',
      features: ['Multi-platform search', 'Passive candidate identification', 'Predictive availability scoring', 'Diversity optimization'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&auto=format'
    },
    {
      id: 3,
      title: 'AI Screening',
      subtitle: 'Intelligent Evaluation',
      icon: 'Brain',
      color: 'from-[#10B981] to-[#059669]',
      description: 'Every candidate is evaluated against your specific criteria using advanced NLP and machine learning. The AI assesses technical skills, experience relevance, communication style, and cultural alignment—all without human bias.',
      features: ['Automated skill assessment', 'Experience verification', 'Communication analysis', 'Bias-free evaluation'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&auto=format'
    },
    {
      id: 4,
      title: 'Hiring Manager Portal',
      subtitle: 'Review & Collaborate',
      icon: 'LayoutDashboard',
      color: 'from-[#F59E0B] to-[#EF4444]',
      description: 'Access your personalized dashboard with AI-ranked candidates, detailed profiles, and predictive success scores. Collaborate with your team, leave feedback, and make decisions—all in one place with full transparency.',
      features: ['AI-ranked candidate lists', 'Team collaboration tools', 'Predictive success metrics', 'Interview scheduling'],
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&h=400&fit=crop&auto=format'
    },
    {
      id: 5,
      title: 'Interview',
      subtitle: 'Make the Perfect Hire',
      icon: 'Users',
      color: 'from-[#EC4899] to-[#8B5CF6]',
      description: 'Go into every interview prepared. Our AI generates customized questions, provides talking points based on the candidate\'s profile, and even predicts potential concerns. Post-interview, get AI-assisted evaluation summaries.',
      features: ['Custom interview guides', 'Real-time insights', 'Structured evaluation forms', 'Offer optimization'],
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop&auto=format'
    }
  ];

  const benefits = [
    {
      icon: 'Clock',
      title: '70% Faster Hiring',
      description: 'Reduce time-to-hire from weeks to days with automated sourcing and screening.',
      stat: '70%'
    },
    {
      icon: 'Target',
      title: '3x Better Matches',
      description: 'AI-powered matching ensures candidates truly fit your requirements and culture.',
      stat: '3x'
    },
    {
      icon: 'TrendingDown',
      title: '50% Cost Reduction',
      description: 'Eliminate agency fees and reduce internal recruitment overhead significantly.',
      stat: '50%'
    },
    {
      icon: 'Shield',
      title: '95% Retention Rate',
      description: 'Better matches lead to longer tenures and reduced turnover costs.',
      stat: '95%'
    },
    {
      icon: 'Scale',
      title: 'Bias-Free Process',
      description: 'AI evaluates candidates on skills and fit, not demographics or backgrounds.',
      stat: '0%'
    },
    {
      icon: 'Zap',
      title: '24/7 Operations',
      description: 'Your AI recruiter never sleeps—sourcing and screening around the clock.',
      stat: '24/7'
    }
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
            className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${
              visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Icon name="Workflow" className="w-4 h-4 text-[#5E6AD2]" />
              <span className="text-sm text-white/80">The 5-Step Hiring Revolution</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
              How{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                HireAI
              </span>{' '}
              Works
            </h1>

            <p className="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
              From job intake to final interview, our AI-powered platform transforms every step of your hiring process. See how we deliver perfect candidates, every time.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/employers"
                className="group px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <Icon name="Building2" className="w-5 h-5" />
                Start Intake
                <Icon name="ArrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/candidates"
                className="px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="User" className="w-5 h-5" />
                Start Screening
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stepper Timeline Section */}
      <section
        id="timeline"
        ref={(el) => (sectionRefs.current.timeline = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${
              visibleSections.timeline ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                Complete Journey
              </span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Click on any step to explore how our AI transforms your hiring process.
            </p>
          </div>

          {/* Interactive Step Navigator */}
          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`group relative flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-gradient-to-r ' + step.color + ' shadow-lg scale-105'
                    : 'bg-white/10 border border-white/20 hover:bg-white/20'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  activeStep === index ? 'bg-white/20' : 'bg-white/10'
                }`}>
                  <Icon name={step.icon} className="w-4 h-4 text-white" />
                </div>
                <span className="font-medium text-white hidden sm:inline">{step.title}</span>
                <span className="font-medium text-white sm:hidden">{step.id}</span>
              </button>
            ))}
          </div>

          {/* Active Step Content */}
          <div
            className={`transition-all duration-500 ${
              visibleSections.timeline ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <GlassCard className="p-6 md:p-10 overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${steps[activeStep].color} flex items-center justify-center shadow-lg`}>
                      <Icon name={steps[activeStep].icon} className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-white/50 font-medium">Step {steps[activeStep].id} of 5</div>
                      <h3 className="text-2xl md:text-3xl font-bold text-white">{steps[activeStep].title}</h3>
                    </div>
                  </div>

                  <p className="text-lg text-white/60 font-medium mb-2">{steps[activeStep].subtitle}</p>
                  <p className="text-white/70 leading-relaxed mb-6">{steps[activeStep].description}</p>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {steps[activeStep].features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${steps[activeStep].color} flex items-center justify-center flex-shrink-0`}>
                          <Icon name="Check" className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm text-white/80">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden">
                    <img
                      src={steps[activeStep].image}
                      alt={steps[activeStep].title}
                      className="w-full h-64 md:h-80 object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=' + steps[activeStep].title;
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${steps[activeStep].color}`}>
                        <Icon name="Sparkles" className="w-3 h-3 text-white" />
                        <span className="text-xs font-medium text-white">AI-Powered</span>
                      </div>
                    </div>
                  </div>

                  {/* Decorative Elements */}
                  <div className={`absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-30 bg-gradient-to-br ${steps[activeStep].color}`} />
                  <div className={`absolute -bottom-4 -left-4 w-32 h-32 rounded-full blur-2xl opacity-20 bg-gradient-to-br ${steps[activeStep].color}`} />
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/50">Process Progress</span>
                  <span className="text-sm text-white/70 font-medium">{((activeStep + 1) / 5 * 100).toFixed(0)}% Complete</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${steps[activeStep].color} rounded-full transition-all duration-500`}
                    style={{ width: `${((activeStep + 1) / 5) * 100}%` }}
                  />
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Process Diagrams Section */}
      <section
        id="process"
        ref={(el) => (sectionRefs.current.process = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${
              visibleSections.process ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Visual{' '}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                Process Flow
              </span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              See how data flows through our AI system at each stage.
            </p>
          </div>

          <div className="relative">
            {/* Connection Lines - Desktop */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] -translate-y-1/2 opacity-30" />

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              {steps.map((step, index) => (
                <div
                  key={step.id}
                  className={`transition-all duration-700 ${
                    visibleSections.process ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <GlassCard className="p-5 h-full relative group hover:scale-105 transition-transform duration-300">
                    {/* Step Number */}
                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center text-sm font-bold text-white shadow-lg">
                      {step.id}
                    </div>

                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon name={step.icon} className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{step.subtitle}</p>

                    {/* Mini Illustration */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map((i) => (
                            <div
                              key={i}
                              className={`w-6 h-6 rounded-full border-2 border-white/20 bg-gradient-to-br ${step.color}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-white/50">Active</span>
                      </div>
                    </div>
                  </GlassCard>

                  {/* Arrow Connector - Mobile/Tablet */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center my-4 lg:hidden">
                      <Icon name="ChevronDown" className="w-6 h-6 text-white/30" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section
        id="benefits"
        ref={(el) => (sectionRefs.current.benefits = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${
              visibleSections.benefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#0EA5E9] bg-clip-text text-transparent">
                HireAI Advantage
              </span>
            </h2>
            <p className="text-white/60 max-w-xl mx-auto">
              Measurable results that transform your hiring outcomes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  visibleSections.benefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <GlassCard className="p-6 h-full group hover:scale-[1.02] transition-transform duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon name={benefit.icon} className="w-6 h-6 text-[#5E6AD2]" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                      {benefit.stat}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{benefit.description}</p>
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
            className={`transition-all duration-1000 ${
              visibleSections.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <GlassCard className="p-8 md:p-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#0EA5E9]/20" />
              
              <div className="relative z-10">
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                      <Icon name="Rocket" className="w-4 h-4 text-[#10B981]" />
                      <span className="text-sm text-white/80">Get Started Today</span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                      Ready to{' '}
                      <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                        Transform
                      </span>
                      <br />Your Hiring?
                    </h2>

                    <p className="text-lg text-white/60 mb-8">
                      Whether you're an employer looking for perfect candidates or a job seeker ready to be discovered, HireAI has you covered.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        to="/employers"
                        className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <Icon name="Building2" className="w-5 h-5" />
                        Start Intake
                        <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </Link>
                      <Link
                        to="/candidates"
                        className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <Icon name="User" className="w-5 h-5" />
                        Start Screening
                      </Link>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="relative rounded-2xl overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop&auto=format"
                        alt="Team collaboration"
                        className="w-full h-64 md:h-80 object-cover rounded-2xl"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/600x500/1a1a2e/eaeaea?text=Team';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    {/* Floating Stats */}
                    <div className="absolute -bottom-4 -left-4 md:-left-8">
                      <GlassCard className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center">
                            <Icon name="TrendingUp" className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="text-xl font-bold text-white">10,000+</div>
                            <div className="text-xs text-white/60">Successful Hires</div>
                          </div>
                        </div>
                      </GlassCard>
                    </div>

                    <div className="absolute -top-4 -right-4 md:-right-8">
                      <GlassCard className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center">
                            <Icon name="Star" className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="text-xl font-bold text-white">4.9/5</div>
                            <div className="text-xs text-white/60">User Rating</div>
                          </div>
                        </div>
                      </GlassCard>
                    </div>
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

export default HowItWorks;