import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visibleSections, setVisibleSections] = useState({});
  const [isLoggedIn] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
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

  // TODO: connect API endpoint
  // useEffect(() => {
  //   fetch(`/api/jobs/${id}`)
  //     .then(res => res.json())
  //     .then(data => setJob(data));
  // }, [id]);

  const job = {
    id: 1,
    title: 'Senior Frontend Engineer',
    company: 'TechCorp',
    companyLogo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=200&h=200&fit=crop&auto=format',
    companyDescription: 'TechCorp is a leading technology company building innovative solutions for the modern web. We are a team of passionate engineers, designers, and product managers working together to create exceptional digital experiences.',
    location: 'San Francisco, CA',
    locationType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: 'Senior',
    department: 'Engineering',
    salary: { min: 150000, max: 200000, currency: 'USD' },
    equity: '0.1% - 0.25%',
    remote: true,
    postedDate: '2 days ago',
    applicationDeadline: 'March 15, 2024',
    applicants: 47,
    matchPercentage: 94,
    description: `We're looking for a Senior Frontend Engineer to join our growing team and help build the next generation of our product. You'll work closely with our design and backend teams to create beautiful, performant, and accessible user interfaces.

As a Senior Frontend Engineer, you will be responsible for architecting and implementing complex frontend features, mentoring junior developers, and contributing to our engineering culture. You'll have the opportunity to work with cutting-edge technologies and make a significant impact on our product.

This role offers a unique opportunity to shape the technical direction of our frontend architecture while working on challenging problems at scale.`,
    responsibilities: [
      'Design and implement complex, reusable UI components using React and TypeScript',
      'Collaborate with designers to translate designs into pixel-perfect, responsive interfaces',
      'Lead technical discussions and contribute to architectural decisions',
      'Mentor junior engineers and conduct code reviews',
      'Optimize application performance and ensure accessibility standards',
      'Write comprehensive tests and documentation',
      'Participate in agile ceremonies and contribute to process improvements'
    ],
    mustHaveRequirements: [
      { skill: 'React', years: '5+ years', matched: true },
      { skill: 'TypeScript', years: '3+ years', matched: true },
      { skill: 'CSS/Tailwind', years: '4+ years', matched: true },
      { skill: 'State Management (Redux/Zustand)', years: '3+ years', matched: true },
      { skill: 'Testing (Jest/React Testing Library)', years: '2+ years', matched: false },
      { skill: 'Git & CI/CD', years: '3+ years', matched: true }
    ],
    niceToHaveRequirements: [
      { skill: 'Next.js', matched: true },
      { skill: 'GraphQL', matched: false },
      { skill: 'Design Systems', matched: true },
      { skill: 'Accessibility (WCAG)', matched: true },
      { skill: 'Performance Optimization', matched: true },
      { skill: 'Team Leadership', matched: false }
    ],
    benefits: [
      { icon: 'Heart', title: 'Health Insurance', description: 'Comprehensive medical, dental, and vision coverage' },
      { icon: 'Home', title: 'Remote Flexibility', description: 'Work from anywhere with flexible hours' },
      { icon: 'GraduationCap', title: 'Learning Budget', description: '$2,000 annual budget for courses and conferences' },
      { icon: 'Plane', title: 'Unlimited PTO', description: 'Take the time you need to recharge' },
      { icon: 'Baby', title: 'Parental Leave', description: '16 weeks paid leave for all parents' },
      { icon: 'Dumbbell', title: 'Wellness Stipend', description: '$100/month for gym, wellness apps, etc.' },
      { icon: 'Laptop', title: 'Equipment', description: 'Latest MacBook Pro and $1,000 home office budget' },
      { icon: 'TrendingUp', title: 'Equity', description: 'Competitive equity package with 4-year vesting' }
    ],
    techStack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL', 'Node.js', 'PostgreSQL', 'AWS'],
    teamSize: 12,
    hiringManager: {
      name: 'Sarah Chen',
      title: 'VP of Engineering',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format'
    },
    matchInsights: {
      skillMatch: 92,
      experienceMatch: 95,
      cultureMatch: 88,
      salaryMatch: 96,
      highlights: [
        'Your React experience exceeds the requirement by 2 years',
        'Your TypeScript skills are a strong match',
        'Your portfolio shows relevant project experience',
        'Salary range aligns with your expectations'
      ],
      gaps: [
        'Consider highlighting any GraphQL experience',
        'Testing experience could be emphasized more'
      ]
    }
  };

  const similarJobs = [
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'InnovateLab',
      location: 'New York, NY',
      salary: { min: 120000, max: 160000 },
      matchPercentage: 89,
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&auto=format'
    },
    {
      id: 3,
      title: 'React Engineer',
      company: 'ScaleUp',
      location: 'Remote',
      salary: { min: 140000, max: 180000 },
      matchPercentage: 87,
      companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop&auto=format'
    },
    {
      id: 4,
      title: 'Senior UI Developer',
      company: 'DesignStudio',
      location: 'Austin, TX',
      salary: { min: 130000, max: 170000 },
      matchPercentage: 85,
      companyLogo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&auto=format'
    }
  ];

  const formatSalary = (min, max) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const handleApply = () => {
    setShowApplyModal(true);
  };

  const submitApplication = () => {
    setApplicationSubmitted(true);
    setTimeout(() => {
      setShowApplyModal(false);
    }, 2000);
  };

  const getMatchColor = (percentage) => {
    if (percentage >= 90) return 'text-[#10B981]';
    if (percentage >= 80) return 'text-[#0EA5E9]';
    if (percentage >= 70) return 'text-[#F59E0B]';
    return 'text-white/60';
  };

  const getMatchBgColor = (percentage) => {
    if (percentage >= 90) return 'from-[#10B981] to-[#059669]';
    if (percentage >= 80) return 'from-[#0EA5E9] to-[#0284C7]';
    if (percentage >= 70) return 'from-[#F59E0B] to-[#D97706]';
    return 'from-white/20 to-white/10';
  };

  return (
    <div className="min-h-screen text-white font-sans">
      <AnimatedBackground />
      <Header />

      {/* Job Header */}
      <section
        id="header"
        ref={(el) => (sectionRefs.current.header = el)}
        className="relative pt-32 pb-8 md:pt-36 md:pb-12"
      >
        <div className="container mx-auto px-4 md:px-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-white/60 hover:text-white mb-6 transition-colors"
          >
            <Icon name="ArrowLeft" className="w-4 h-4" />
            Back to Jobs
          </button>

          <div
            className={`transition-all duration-1000 ${visibleSections.header ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-6 md:p-8">
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/200x200/5E6AD2/ffffff?text=' + job.company.charAt(0);
                      }}
                    />
                    <div className="flex-1">
                      <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">{job.title}</h1>
                      <p className="text-lg text-white/70">{job.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-sm text-white/80">
                      <Icon name="MapPin" className="w-4 h-4" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-sm text-white/80">
                      <Icon name="Building2" className="w-4 h-4" />
                      {job.locationType}
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-sm text-white/80">
                      <Icon name="Briefcase" className="w-4 h-4" />
                      {job.employmentType}
                    </span>
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/10 text-sm text-white/80">
                      <Icon name="Star" className="w-4 h-4" />
                      {job.experienceLevel}
                    </span>
                    {job.remote && (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#10B981]/20 border border-[#10B981]/30 text-sm text-[#10B981]">
                        <Icon name="Wifi" className="w-4 h-4" />
                        Remote OK
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
                    <span className="flex items-center gap-1">
                      <Icon name="Clock" className="w-4 h-4" />
                      Posted {job.postedDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Users" className="w-4 h-4" />
                      {job.applicants} applicants
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Calendar" className="w-4 h-4" />
                      Apply by {job.applicationDeadline}
                    </span>
                  </div>
                </div>

                <div className="lg:w-72 flex flex-col gap-4">
                  {isLoggedIn && (
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${getMatchBgColor(job.matchPercentage)} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="relative z-10 text-center">
                        <div className="text-4xl font-bold text-white mb-1">{job.matchPercentage}%</div>
                        <div className="text-sm text-white/90">Match Score</div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleApply}
                    className="w-full py-3 px-6 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <Icon name="Send" className="w-5 h-5" />
                    Apply Now
                  </button>

                  <button
                    onClick={() => setIsSaved(!isSaved)}
                    className={`w-full py-3 px-6 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2 ${isSaved
                      ? 'bg-[#5E6AD2]/20 border border-[#5E6AD2] text-[#5E6AD2]'
                      : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
                    }`}
                  >
                    <Icon name={isSaved ? 'BookmarkCheck' : 'Bookmark'} className="w-5 h-5" />
                    {isSaved ? 'Saved' : 'Save Job'}
                  </button>

                  <button className="w-full py-3 px-6 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2">
                    <Icon name="Share2" className="w-5 h-5" />
                    Share
                  </button>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 pb-16">
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Match Insights - Only for logged in users */}
            {isLoggedIn && (
              <section
                id="insights"
                ref={(el) => (sectionRefs.current.insights = el)}
              >
                <div
                  className={`transition-all duration-1000 ${visibleSections.insights ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                  <GlassCard className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center">
                        <Icon name="Sparkles" className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-xl font-bold text-white">Your Match Insights</h2>
                    </div>

                    <div className="grid sm:grid-cols-4 gap-4 mb-6">
                      {[
                        { label: 'Skills', value: job.matchInsights.skillMatch, icon: 'Code' },
                        { label: 'Experience', value: job.matchInsights.experienceMatch, icon: 'Briefcase' },
                        { label: 'Culture', value: job.matchInsights.cultureMatch, icon: 'Heart' },
                        { label: 'Salary', value: job.matchInsights.salaryMatch, icon: 'DollarSign' }
                      ].map((item, idx) => (
                        <div key={idx} className="p-4 bg-white/5 rounded-xl border border-white/10 text-center">
                          <Icon name={item.icon} className="w-5 h-5 text-white/50 mx-auto mb-2" />
                          <div className={`text-2xl font-bold ${getMatchColor(item.value)}`}>{item.value}%</div>
                          <div className="text-xs text-white/60">{item.label}</div>
                        </div>
                      ))}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-semibold text-[#10B981] mb-3 flex items-center gap-2">
                          <Icon name="ThumbsUp" className="w-4 h-4" />
                          Strengths
                        </h4>
                        <ul className="space-y-2">
                          {job.matchInsights.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                              <Icon name="Check" className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#F59E0B] mb-3 flex items-center gap-2">
                          <Icon name="Lightbulb" className="w-4 h-4" />
                          Tips to Improve
                        </h4>
                        <ul className="space-y-2">
                          {job.matchInsights.gaps.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                              <Icon name="ArrowRight" className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              </section>
            )}

            {/* Job Description */}
            <section
              id="description"
              ref={(el) => (sectionRefs.current.description = el)}
            >
              <div
                className={`transition-all duration-1000 ${visibleSections.description ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="FileText" className="w-5 h-5 text-[#5E6AD2]" />
                    About the Role
                  </h2>
                  <div className="text-white/70 leading-relaxed whitespace-pre-line mb-6">
                    {job.description}
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-4">Responsibilities</h3>
                  <ul className="space-y-3">
                    {job.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/70">
                        <div className="w-6 h-6 rounded-lg bg-[#5E6AD2]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Icon name="ChevronRight" className="w-4 h-4 text-[#5E6AD2]" />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </div>
            </section>

            {/* Requirements */}
            <section
              id="requirements"
              ref={(el) => (sectionRefs.current.requirements = el)}
            >
              <div
                className={`transition-all duration-1000 ${visibleSections.requirements ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="CheckSquare" className="w-5 h-5 text-[#5E6AD2]" />
                    Requirements
                  </h2>

                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                      Must Have
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {job.mustHaveRequirements.map((req, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center justify-between p-3 rounded-xl border ${
                            isLoggedIn && req.matched
                              ? 'bg-[#10B981]/10 border-[#10B981]/30'
                              : 'bg-white/5 border-white/10'
                          }`}
                        >
                          <div>
                            <div className="font-medium text-white">{req.skill}</div>
                            <div className="text-xs text-white/60">{req.years}</div>
                          </div>
                          {isLoggedIn && (
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${req.matched ? 'bg-[#10B981]' : 'bg-white/20'}`}>
                              <Icon name={req.matched ? 'Check' : 'Minus'} className={`w-3 h-3 ${req.matched ? 'text-white' : 'text-white/50'}`} />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                      Nice to Have
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {job.niceToHaveRequirements.map((req, idx) => (
                        <span
                          key={idx}
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm ${
                            isLoggedIn && req.matched
                              ? 'bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981]'
                              : 'bg-white/10 border border-white/10 text-white/70'
                          }`}
                        >
                          {req.skill}
                          {isLoggedIn && req.matched && <Icon name="Check" className="w-3 h-3" />}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            </section>

            {/* Compensation */}
            <section
              id="compensation"
              ref={(el) => (sectionRefs.current.compensation = el)}
            >
              <div
                className={`transition-all duration-1000 ${visibleSections.compensation ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="Wallet" className="w-5 h-5 text-[#5E6AD2]" />
                    Compensation & Benefits
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8">
                    <div className="p-4 bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 rounded-xl border border-white/10">
                      <div className="text-sm text-white/60 mb-1">Base Salary</div>
                      <div className="text-2xl font-bold text-white">{formatSalary(job.salary.min, job.salary.max)}</div>
                      <div className="text-sm text-white/50">per year</div>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-[#10B981]/20 to-[#059669]/20 rounded-xl border border-white/10">
                      <div className="text-sm text-white/60 mb-1">Equity</div>
                      <div className="text-2xl font-bold text-white">{job.equity}</div>
                      <div className="text-sm text-white/50">ownership stake</div>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-4">Benefits</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {job.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="w-10 h-10 rounded-xl bg-[#5E6AD2]/20 flex items-center justify-center flex-shrink-0">
                          <Icon name={benefit.icon} className="w-5 h-5 text-[#5E6AD2]" />
                        </div>
                        <div>
                          <div className="font-medium text-white">{benefit.title}</div>
                          <div className="text-sm text-white/60">{benefit.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Company Info */}
            <section
              id="company"
              ref={(el) => (sectionRefs.current.company = el)}
            >
              <div
                className={`transition-all duration-1000 ${visibleSections.company ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">About {job.company}</h3>
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=300&fit=crop&auto=format"
                    alt={`${job.company} office`}
                    className="w-full h-32 object-cover rounded-xl mb-4"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/600x300/1a1a2e/eaeaea?text=Office';
                    }}
                  />
                  <p className="text-sm text-white/70 mb-4">{job.companyDescription}</p>
                  <Link
                    to={`/companies/${job.company.toLowerCase()}`}
                    className="inline-flex items-center gap-2 text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors"
                  >
                    View company profile
                    <Icon name="ExternalLink" className="w-4 h-4" />
                  </Link>
                </GlassCard>
              </div>
            </section>

            {/* Tech Stack */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {job.techStack.map((tech, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-[#5E6AD2]/10 border border-[#5E6AD2]/20 rounded-xl text-sm text-[#5E6AD2]">
                    {tech}
                  </span>
                ))}
              </div>
            </GlassCard>

            {/* Hiring Manager */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Hiring Manager</h3>
              <div className="flex items-center gap-4">
                <img
                  src={job.hiringManager.image}
                  alt={job.hiringManager.name}
                  className="w-14 h-14 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + job.hiringManager.name.charAt(0);
                  }}
                />
                <div>
                  <div className="font-medium text-white">{job.hiringManager.name}</div>
                  <div className="text-sm text-white/60">{job.hiringManager.title}</div>
                </div>
              </div>
            </GlassCard>

            {/* Team Info */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Team</h3>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#5E6AD2]/20 flex items-center justify-center">
                  <Icon name="Users" className="w-6 h-6 text-[#5E6AD2]" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{job.teamSize}</div>
                  <div className="text-sm text-white/60">people in {job.department}</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Similar Jobs */}
        <section
          id="similar"
          ref={(el) => (sectionRefs.current.similar = el)}
          className="mt-12"
        >
          <div
            className={`transition-all duration-1000 ${visibleSections.similar ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <h2 className="text-2xl font-bold text-white mb-6">Similar Jobs</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {similarJobs.map((similarJob) => (
                <Link key={similarJob.id} to={`/jobs/${similarJob.id}`}>
                  <GlassCard className="p-5 h-full group hover:scale-[1.02] transition-transform duration-300">
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={similarJob.companyLogo}
                        alt={similarJob.company}
                        className="w-12 h-12 rounded-xl object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + similarJob.company.charAt(0);
                        }}
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-white group-hover:text-[#5E6AD2] transition-colors">{similarJob.title}</h3>
                        <p className="text-sm text-white/60">{similarJob.company}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-white/70">{similarJob.location}</div>
                        <div className="text-sm font-medium text-white">{formatSalary(similarJob.salary.min, similarJob.salary.max)}</div>
                      </div>
                      {isLoggedIn && (
                        <div className={`px-2 py-1 rounded-lg text-sm font-bold ${getMatchColor(similarJob.matchPercentage)}`}>
                          {similarJob.matchPercentage}%
                        </div>
                      )}
                    </div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowApplyModal(false)} />
          <div className="relative w-full max-w-lg">
            <GlassCard className="p-6 md:p-8">
              {!applicationSubmitted ? (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Apply to {job.company}</h3>
                    <button
                      onClick={() => setShowApplyModal(false)}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      <Icon name="X" className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-center gap-4 p-4 bg-[#10B981]/10 rounded-xl border border-[#10B981]/30 mb-4">
                      <Icon name="Sparkles" className="w-6 h-6 text-[#10B981]" />
                      <div>
                        <div className="font-medium text-white">Your AI Screen is ready</div>
                        <div className="text-sm text-white/60">Your profile will be automatically attached</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-white/70 mb-2">Cover Letter (Optional)</label>
                        <textarea
                          rows={4}
                          placeholder="Tell them why you're interested..."
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-white/70 mb-2">Additional Links</label>
                        <input
                          type="text"
                          placeholder="Portfolio, GitHub, LinkedIn..."
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowApplyModal(false)}
                      className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={submitApplication}
                      className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all"
                    >
                      Submit Application
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-[#10B981]/20 flex items-center justify-center mx-auto mb-4">
                    <Icon name="Check" className="w-8 h-8 text-[#10B981]" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Application Submitted!</h3>
                  <p className="text-white/60">You'll hear back within 5 business days</p>
                </div>
              )}
            </GlassCard>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default JobDetail;