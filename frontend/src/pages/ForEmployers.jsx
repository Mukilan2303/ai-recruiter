import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const ForEmployers = () => {
  const [activePreview, setActivePreview] = useState(0);
  const [selectedPlan, setSelectedPlan] = useState('growth');
  const [billingCycle, setBillingCycle] = useState('monthly');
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePreview((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const benefits = [
    {
      icon: 'Zap',
      title: 'Lightning Fast Hiring',
      description: 'Reduce time-to-hire by 70% with AI-powered sourcing and screening that works 24/7.',
      stat: '70%',
      statLabel: 'Faster',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]'
    },
    {
      icon: 'Target',
      title: 'Quality Candidates',
      description: 'Our AI learns your preferences to deliver candidates that match your exact requirements.',
      stat: '3x',
      statLabel: 'Better Match',
      gradient: 'from-[#0EA5E9] to-[#06B6D4]'
    },
    {
      icon: 'BarChart3',
      title: 'Clear Signal',
      description: 'Data-driven insights and predictive scores help you make confident hiring decisions.',
      stat: '95%',
      statLabel: 'Accuracy',
      gradient: 'from-[#10B981] to-[#059669]'
    },
    {
      icon: 'DollarSign',
      title: 'Cost Efficient',
      description: 'Eliminate agency fees and reduce internal recruitment costs significantly.',
      stat: '50%',
      statLabel: 'Savings',
      gradient: 'from-[#F59E0B] to-[#EF4444]'
    },
    {
      icon: 'Users',
      title: 'Team Collaboration',
      description: 'Built-in tools for hiring managers and teams to review, comment, and decide together.',
      stat: '100%',
      statLabel: 'Visibility',
      gradient: 'from-[#EC4899] to-[#8B5CF6]'
    },
    {
      icon: 'Shield',
      title: 'Bias-Free Process',
      description: 'AI evaluates skills and fit without demographic bias, supporting your DEI goals.',
      stat: '0%',
      statLabel: 'Bias',
      gradient: 'from-[#14B8A6] to-[#0EA5E9]'
    }
  ];

  const portalPreviews = [
    {
      title: 'Pipeline Kanban',
      description: 'Visual pipeline management with drag-and-drop candidate stages',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format'
    },
    {
      title: 'Candidate Cards',
      description: 'Detailed profiles with AI-generated scores and insights',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop&auto=format'
    },
    {
      title: 'Analytics Dashboard',
      description: 'Real-time metrics and hiring funnel analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format'
    }
  ];

  const intakeFeatures = [
    {
      icon: 'FileText',
      title: 'Smart Job Description',
      description: 'AI generates optimized job descriptions based on role requirements and market data.'
    },
    {
      icon: 'Brain',
      title: 'Skills Taxonomy',
      description: 'Deep understanding of technical and soft skills with automatic synonym mapping.'
    },
    {
      icon: 'Heart',
      title: 'Culture Fit Parameters',
      description: 'Define your team dynamics and company values for better cultural alignment.'
    },
    {
      icon: 'TrendingUp',
      title: 'Salary Benchmarking',
      description: 'Real-time market data to help you offer competitive compensation packages.'
    },
    {
      icon: 'Settings',
      title: 'Custom Screening',
      description: 'Create role-specific assessment criteria and knockout questions.'
    },
    {
      icon: 'Calendar',
      title: 'Timeline Planning',
      description: 'Set hiring deadlines and get AI-optimized sourcing schedules.'
    }
  ];

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for small teams just getting started',
      monthlyPrice: 299,
      yearlyPrice: 249,
      features: [
        { text: 'Up to 5 active jobs', included: true },
        { text: 'AI sourcing (500 candidates/mo)', included: true },
        { text: 'Basic screening', included: true },
        { text: 'Email support', included: true },
        { text: 'Team collaboration', included: false },
        { text: 'Custom integrations', included: false },
        { text: 'Advanced analytics', included: false },
        { text: 'Dedicated success manager', included: false }
      ],
      popular: false
    },
    {
      id: 'growth',
      name: 'Growth',
      description: 'For growing companies with serious hiring needs',
      monthlyPrice: 799,
      yearlyPrice: 649,
      features: [
        { text: 'Up to 25 active jobs', included: true },
        { text: 'AI sourcing (2,500 candidates/mo)', included: true },
        { text: 'Advanced AI screening', included: true },
        { text: 'Priority support', included: true },
        { text: 'Team collaboration', included: true },
        { text: 'ATS integrations', included: true },
        { text: 'Advanced analytics', included: false },
        { text: 'Dedicated success manager', included: false }
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Custom solutions for large organizations',
      monthlyPrice: null,
      yearlyPrice: null,
      features: [
        { text: 'Unlimited active jobs', included: true },
        { text: 'Unlimited AI sourcing', included: true },
        { text: 'Custom AI models', included: true },
        { text: '24/7 phone support', included: true },
        { text: 'Unlimited team members', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'Advanced analytics & API', included: true },
        { text: 'Dedicated success manager', included: true }
      ],
      popular: false
    }
  ];

  const securityFeatures = [
    {
      icon: 'Lock',
      title: 'SOC 2 Type II',
      description: 'Enterprise-grade security compliance'
    },
    {
      icon: 'Shield',
      title: 'GDPR Compliant',
      description: 'Full data protection regulations adherence'
    },
    {
      icon: 'Key',
      title: 'Encryption',
      description: 'AES-256 encryption at rest and in transit'
    },
    {
      icon: 'Eye',
      title: 'Data Privacy',
      description: 'Your data is never shared or used for training'
    }
  ];

  const mockCandidates = [
    { name: 'Sarah Chen', role: 'Senior Engineer', score: 94, status: 'Interview' },
    { name: 'Marcus Johnson', role: 'Full Stack Dev', score: 91, status: 'Screening' },
    { name: 'Emily Rodriguez', role: 'Tech Lead', score: 88, status: 'Review' }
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
                <Icon name="Building2" className="w-4 h-4 text-[#5E6AD2]" />
                <span className="text-sm text-white/80">For Employers</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Hire the{' '}
                <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                  Perfect Candidate
                </span>
                <br />Every Single Time
              </h1>

              <p className="text-lg md:text-xl text-white/70 mb-8 max-w-xl">
                Transform your recruiting with AI that understands your needs, sources the best talent, and delivers candidates that truly fit your team.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/intake"
                  className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                >
                  Start Your Intake
                  <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link
                  to="/demo"
                  className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  <Icon name="Play" className="w-5 h-5" />
                  Watch Demo
                </Link>
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-300 ${visibleSections.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <GlassCard className="p-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop&auto=format"
                    alt="Employer dashboard preview"
                    className="w-full h-64 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x500/1a1a2e/eaeaea?text=Dashboard';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#10B981] rounded-full animate-pulse" />
                        <span className="text-sm text-white">Live Pipeline</span>
                      </div>
                      <span className="text-sm text-white/70">47 candidates</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  {mockCandidates.map((candidate, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center text-sm font-bold">
                          {candidate.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-white">{candidate.name}</div>
                          <div className="text-xs text-white/60">{candidate.role}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-bold text-[#10B981]">{candidate.score}%</div>
                          <div className="text-xs text-white/50">Match</div>
                        </div>
                        <div className={`px-2 py-1 rounded-lg text-xs font-medium ${
                          candidate.status === 'Interview' ? 'bg-[#10B981]/20 text-[#10B981]' :
                          candidate.status === 'Screening' ? 'bg-[#0EA5E9]/20 text-[#0EA5E9]' :
                          'bg-[#F59E0B]/20 text-[#F59E0B]'
                        }`}>
                          {candidate.status}
                        </div>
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

      {/* Benefits Grid */}
      <section
        id="benefits"
        ref={(el) => (sectionRefs.current.benefits = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.benefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why Employers{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                Love HireAI
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Speed, quality, and clarity—everything you need to build world-class teams.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${visibleSections.benefits ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <GlassCard className="p-6 h-full group hover:scale-[1.02] transition-transform duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon name={benefit.icon} className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                        {benefit.stat}
                      </div>
                      <div className="text-xs text-white/50">{benefit.statLabel}</div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                  <p className="text-white/60 leading-relaxed">{benefit.description}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Preview */}
      <section
        id="portal"
        ref={(el) => (sectionRefs.current.portal = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.portal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Your{' '}
              <span className="bg-gradient-to-r from-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                Command Center
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              A powerful yet intuitive portal designed for hiring managers who demand the best.
            </p>
          </div>

          <div
            className={`transition-all duration-1000 ${visibleSections.portal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-6 md:p-8">
              <div className="flex flex-wrap gap-3 mb-6">
                {portalPreviews.map((preview, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePreview(index)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activePreview === index
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {preview.title}
                  </button>
                ))}
              </div>

              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={portalPreviews[activePreview].image}
                  alt={portalPreviews[activePreview].title}
                  className="w-full h-64 md:h-96 object-cover transition-opacity duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/800x500/1a1a2e/eaeaea?text=Portal+Preview';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{portalPreviews[activePreview].title}</h3>
                  <p className="text-white/70">{portalPreviews[activePreview].description}</p>
                </div>
              </div>

              <div className="flex justify-center gap-2 mt-6">
                {portalPreviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePreview(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${activePreview === index ? 'w-8 bg-[#5E6AD2]' : 'bg-white/30'}`}
                  />
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Intake Deep Dive */}
      <section
        id="intake"
        ref={(el) => (sectionRefs.current.intake = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className={`transition-all duration-1000 ${visibleSections.intake ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                The Smartest{' '}
                <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                  Intake Process
                </span>
              </h2>
              <p className="text-lg text-white/60 mb-8">
                Our AI-powered intake goes beyond basic job descriptions. We capture the nuances of your ideal candidate to ensure perfect matches every time.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {intakeFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ${visibleSections.intake ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <GlassCard className="p-4 h-full">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 border border-white/10 flex items-center justify-center flex-shrink-0">
                          <Icon name={feature.icon} className="w-5 h-5 text-[#5E6AD2]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                          <p className="text-sm text-white/60">{feature.description}</p>
                        </div>
                      </div>
                    </GlassCard>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`relative transition-all duration-1000 delay-300 ${visibleSections.intake ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <GlassCard className="p-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop&auto=format"
                    alt="Intake process"
                    className="w-full h-64 object-cover rounded-xl"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Intake';
                    }}
                  />
                </div>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <span className="text-white/70">Job Description</span>
                    <div className="flex items-center gap-2">
                      <div className="w-full h-2 w-24 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-full bg-gradient-to-r from-[#10B981] to-[#059669] rounded-full" />
                      </div>
                      <Icon name="Check" className="w-4 h-4 text-[#10B981]" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <span className="text-white/70">Skills Matrix</span>
                    <div className="flex items-center gap-2">
                      <div className="w-full h-2 w-24 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-[#0EA5E9] to-[#06B6D4] rounded-full" />
                      </div>
                      <span className="text-xs text-white/50">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <span className="text-white/70">Culture Parameters</span>
                    <div className="flex items-center gap-2">
                      <div className="w-full h-2 w-24 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-1/2 bg-gradient-to-r from-[#5E6AD2] to-[#7C3AED] rounded-full" />
                      </div>
                      <span className="text-xs text-white/50">50%</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section
        id="pricing"
        ref={(el) => (sectionRefs.current.pricing = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`text-center mb-12 transition-all duration-1000 ${visibleSections.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Simple,{' '}
              <span className="bg-gradient-to-r from-[#10B981] to-[#0EA5E9] bg-clip-text text-transparent">
                Transparent Pricing
              </span>
            </h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto mb-8">
              Choose the plan that fits your hiring needs. All plans include our core AI features.
            </p>

            <div className="inline-flex items-center gap-2 p-1 rounded-xl bg-white/10 border border-white/20">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${billingCycle === 'monthly' ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white' : 'text-white/70'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${billingCycle === 'yearly' ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white' : 'text-white/70'}`}
              >
                Yearly
                <span className="ml-2 text-xs text-[#10B981]">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.id}
                className={`transition-all duration-700 ${visibleSections.pricing ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <GlassCard className={`p-6 h-full relative ${plan.popular ? 'border-[#5E6AD2] border-2' : ''}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] rounded-full text-xs font-bold text-white">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                    <p className="text-sm text-white/60">{plan.description}</p>
                  </div>

                  <div className="mb-6">
                    {plan.monthlyPrice ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white">
                          ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                        </span>
                        <span className="text-white/60">/month</span>
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-white">Custom Pricing</div>
                    )}
                  </div>

                  <div className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${feature.included ? 'bg-[#10B981]/20' : 'bg-white/10'}`}>
                          <Icon
                            name={feature.included ? 'Check' : 'X'}
                            className={`w-3 h-3 ${feature.included ? 'text-[#10B981]' : 'text-white/30'}`}
                          />
                        </div>
                        <span className={feature.included ? 'text-white/80' : 'text-white/40'}>
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${plan.popular
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white hover:shadow-lg hover:shadow-[#5E6AD2]/30'
                      : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    {plan.monthlyPrice ? 'Get Started' : 'Contact Sales'}
                  </button>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Privacy */}
      <section
        id="security"
        ref={(el) => (sectionRefs.current.security = el)}
        className="py-16 md:py-24 relative"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`transition-all duration-1000 ${visibleSections.security ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-8 md:p-12">
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] mb-6">
                  <Icon name="ShieldCheck" className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Enterprise-Grade{' '}
                  <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                    Security
                  </span>
                </h2>
                <p className="text-lg text-white/60 max-w-2xl mx-auto">
                  Your data security is our top priority. We maintain the highest standards of compliance and protection.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {securityFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 flex items-center justify-center mx-auto mb-4">
                      <Icon name={feature.icon} className="w-6 h-6 text-[#5E6AD2]" />
                    </div>
                    <h4 className="font-semibold text-white mb-2">{feature.title}</h4>
                    <p className="text-sm text-white/60">{feature.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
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
              <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/30 via-transparent to-[#0EA5E9]/20" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
                  <Icon name="Rocket" className="w-4 h-4 text-[#10B981]" />
                  <span className="text-sm text-white/80">Start hiring smarter today</span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  Ready to Find Your{' '}
                  <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                    Perfect Hire?
                  </span>
                </h2>

                <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto">
                  Begin your intake process now and let our AI start finding your ideal candidates within hours, not weeks.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    to="/intake"
                    className="group px-8 py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
                  >
                    <Icon name="ClipboardList" className="w-5 h-5" />
                    Start Your Intake
                    <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                  <Link
                    to="/contact"
                    className="px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon name="MessageSquare" className="w-5 h-5" />
                    Talk to Sales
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

      <Footer />
    </div>
  );
};

export default ForEmployers;