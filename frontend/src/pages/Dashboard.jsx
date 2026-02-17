import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const Dashboard = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [selectedPeriod, setSelectedPeriod] = useState('7d');
  const [isLoading, setIsLoading] = useState(true);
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
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // TODO: connect API endpoint GET /api/analytics/overview
  const analyticsData = {
    activeJobs: 12,
    activeJobsChange: 3,
    totalCandidates: 847,
    totalCandidatesChange: 124,
    screeningRate: 78,
    screeningRateChange: 5,
    avgMatchScore: 84,
    avgMatchScoreChange: 2,
    timeToInterview: 4.2,
    timeToInterviewChange: -0.8,
    interviewsScheduled: 28,
    interviewsScheduledChange: 7
  };

  const kpiCards = [
    {
      title: 'Active Jobs',
      value: analyticsData.activeJobs,
      change: analyticsData.activeJobsChange,
      changeType: 'positive',
      icon: 'Briefcase',
      gradient: 'from-[#5E6AD2] to-[#7C3AED]',
      suffix: ''
    },
    {
      title: 'Candidates Sourced',
      value: analyticsData.totalCandidates,
      change: analyticsData.totalCandidatesChange,
      changeType: 'positive',
      icon: 'Users',
      gradient: 'from-[#0EA5E9] to-[#06B6D4]',
      suffix: ''
    },
    {
      title: 'Screening Rate',
      value: analyticsData.screeningRate,
      change: analyticsData.screeningRateChange,
      changeType: 'positive',
      icon: 'CheckCircle',
      gradient: 'from-[#10B981] to-[#059669]',
      suffix: '%'
    },
    {
      title: 'Avg Match Score',
      value: analyticsData.avgMatchScore,
      change: analyticsData.avgMatchScoreChange,
      changeType: 'positive',
      icon: 'Target',
      gradient: 'from-[#F59E0B] to-[#EF4444]',
      suffix: '%'
    },
    {
      title: 'Time to Interview',
      value: analyticsData.timeToInterview,
      change: Math.abs(analyticsData.timeToInterviewChange),
      changeType: analyticsData.timeToInterviewChange < 0 ? 'positive' : 'negative',
      icon: 'Clock',
      gradient: 'from-[#EC4899] to-[#8B5CF6]',
      suffix: ' days'
    },
    {
      title: 'Interviews Scheduled',
      value: analyticsData.interviewsScheduled,
      change: analyticsData.interviewsScheduledChange,
      changeType: 'positive',
      icon: 'Calendar',
      gradient: 'from-[#14B8A6] to-[#0EA5E9]',
      suffix: ''
    }
  ];

  // TODO: connect API endpoint GET /api/jobs
  const activeJobs = [
    {
      id: 1,
      title: 'Senior Frontend Engineer',
      department: 'Engineering',
      candidates: 47,
      newToday: 5,
      avgMatch: 86,
      status: 'active',
      postedDate: '2 days ago'
    },
    {
      id: 2,
      title: 'Product Manager',
      department: 'Product',
      candidates: 32,
      newToday: 3,
      avgMatch: 82,
      status: 'active',
      postedDate: '5 days ago'
    },
    {
      id: 3,
      title: 'UX Designer',
      department: 'Design',
      candidates: 28,
      newToday: 2,
      avgMatch: 79,
      status: 'active',
      postedDate: '1 week ago'
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Engineering',
      candidates: 19,
      newToday: 4,
      avgMatch: 88,
      status: 'active',
      postedDate: '3 days ago'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'candidate_applied',
      message: 'Sarah Chen applied for Senior Frontend Engineer',
      time: '5 minutes ago',
      icon: 'UserPlus',
      color: 'text-[#10B981]'
    },
    {
      id: 2,
      type: 'interview_scheduled',
      message: 'Interview scheduled with Marcus Johnson for Product Manager',
      time: '1 hour ago',
      icon: 'Calendar',
      color: 'text-[#0EA5E9]'
    },
    {
      id: 3,
      type: 'screening_complete',
      message: 'AI screening completed for 12 candidates',
      time: '2 hours ago',
      icon: 'CheckCircle',
      color: 'text-[#5E6AD2]'
    },
    {
      id: 4,
      type: 'high_match',
      message: 'High match (94%) candidate found for DevOps Engineer',
      time: '3 hours ago',
      icon: 'Star',
      color: 'text-[#F59E0B]'
    },
    {
      id: 5,
      type: 'job_posted',
      message: 'New job posted: Data Scientist',
      time: '5 hours ago',
      icon: 'Briefcase',
      color: 'text-[#EC4899]'
    },
    {
      id: 6,
      type: 'offer_sent',
      message: 'Offer sent to Emily Rodriguez for UX Designer',
      time: '1 day ago',
      icon: 'Send',
      color: 'text-[#10B981]'
    }
  ];

  const topCandidates = [
    {
      id: 1,
      name: 'Alex Thompson',
      role: 'Senior Frontend Engineer',
      matchScore: 96,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
      status: 'Interview'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Product Manager',
      matchScore: 94,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format',
      status: 'Screening'
    },
    {
      id: 3,
      name: 'Marcus Chen',
      role: 'DevOps Engineer',
      matchScore: 92,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
      status: 'Review'
    }
  ];

  const quickActions = [
    {
      title: 'Create New Job',
      description: 'Post a new position and start sourcing candidates',
      icon: 'Plus',
      link: '/jobs/create',
      gradient: 'from-[#5E6AD2] to-[#0EA5E9]'
    },
    {
      title: 'Continue Intake',
      description: 'Complete your pending job intake forms',
      icon: 'FileEdit',
      link: '/intake',
      gradient: 'from-[#0EA5E9] to-[#10B981]',
      badge: '2 pending'
    },
    {
      title: 'View Pipeline',
      description: 'Manage candidates across all hiring stages',
      icon: 'Kanban',
      link: '/pipeline',
      gradient: 'from-[#10B981] to-[#059669]'
    },
    {
      title: 'Schedule Interviews',
      description: 'Set up interviews with shortlisted candidates',
      icon: 'CalendarPlus',
      link: '/interviews',
      gradient: 'from-[#F59E0B] to-[#EF4444]'
    }
  ];

  const pipelineStats = [
    { stage: 'Applied', count: 234, color: 'bg-[#5E6AD2]' },
    { stage: 'Screening', count: 89, color: 'bg-[#0EA5E9]' },
    { stage: 'Interview', count: 45, color: 'bg-[#10B981]' },
    { stage: 'Offer', count: 12, color: 'bg-[#F59E0B]' },
    { stage: 'Hired', count: 8, color: 'bg-[#EC4899]' }
  ];

  const user = {
    name: 'Jennifer Walsh',
    role: 'Hiring Manager',
    company: 'TechCorp',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format'
  };

  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading your dashboard...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-white font-sans">
      <AnimatedBackground />
      <Header />

      {/* Dashboard Header */}
      <section className="relative pt-28 pb-6 md:pt-32 md:pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-white/20"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + user.name.charAt(0);
                }}
              />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">Welcome back, {user.name.split(' ')[0]}</h1>
                <p className="text-white/60">{user.role} at {user.company}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 p-1 rounded-xl bg-white/10 border border-white/20">
                {['24h', '7d', '30d', '90d'].map((period) => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${selectedPeriod === period
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>

              <button className="p-2.5 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-colors">
                <Icon name="Bell" className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Overview */}
      <section
        id="kpi"
        ref={(el) => (sectionRefs.current.kpi = el)}
        className="py-6"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {kpiCards.map((kpi, index) => (
              <div
                key={index}
                className={`transition-all duration-700 ${visibleSections.kpi ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <GlassCard className="p-4 h-full group hover:scale-[1.02] transition-transform duration-300">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon name={kpi.icon} className="w-5 h-5 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${kpi.changeType === 'positive' ? 'text-[#10B981]' : 'text-[#EF4444]'}`}>
                      <Icon name={kpi.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} className="w-3 h-3" />
                      {kpi.change}{kpi.title.includes('Rate') || kpi.title.includes('Score') ? '%' : ''}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">
                    {formatNumber(kpi.value)}{kpi.suffix}
                  </div>
                  <div className="text-xs text-white/60">{kpi.title}</div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <section
        id="content"
        ref={(el) => (sectionRefs.current.content = el)}
        className="py-6"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Active Jobs & Pipeline */}
            <div className="lg:col-span-2 space-y-6">
              {/* Active Jobs */}
              <div
                className={`transition-all duration-1000 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <Icon name="Briefcase" className="w-5 h-5 text-[#5E6AD2]" />
                      Active Jobs
                    </h2>
                    <Link
                      to="/jobs"
                      className="text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors flex items-center gap-1"
                    >
                      View all
                      <Icon name="ArrowRight" className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="space-y-3">
                    {activeJobs.map((job) => (
                      <Link
                        key={job.id}
                        to={`/jobs/${job.id}`}
                        className="block p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-white group-hover:text-[#5E6AD2] transition-colors">{job.title}</h3>
                              {job.newToday > 0 && (
                                <span className="px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] text-xs rounded-full">
                                  +{job.newToday} new
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-4 text-sm text-white/60">
                              <span>{job.department}</span>
                              <span>•</span>
                              <span>{job.candidates} candidates</span>
                              <span>•</span>
                              <span>{job.postedDate}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#10B981]">{job.avgMatch}%</div>
                            <div className="text-xs text-white/50">Avg Match</div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Pipeline Overview */}
              <div
                className={`transition-all duration-1000 delay-200 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                      <Icon name="Kanban" className="w-5 h-5 text-[#0EA5E9]" />
                      Pipeline Overview
                    </h2>
                    <Link
                      to="/pipeline"
                      className="text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors flex items-center gap-1"
                    >
                      Full pipeline
                      <Icon name="ArrowRight" className="w-4 h-4" />
                    </Link>
                  </div>

                  <div className="flex items-end justify-between gap-2 mb-4 h-32">
                    {pipelineStats.map((stage, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center">
                        <div
                          className={`w-full ${stage.color} rounded-t-lg transition-all duration-500`}
                          style={{ height: `${(stage.count / 250) * 100}%`, minHeight: '20px' }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between gap-2">
                    {pipelineStats.map((stage, index) => (
                      <div key={index} className="flex-1 text-center">
                        <div className="text-lg font-bold text-white">{stage.count}</div>
                        <div className="text-xs text-white/60">{stage.stage}</div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Quick Actions */}
              <div
                className={`transition-all duration-1000 delay-300 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Icon name="Zap" className="w-5 h-5 text-[#F59E0B]" />
                  Quick Actions
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <Link
                      key={index}
                      to={action.link}
                      className="group"
                    >
                      <GlassCard className="p-5 h-full hover:scale-[1.02] transition-transform duration-300">
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                            <Icon name={action.icon} className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-white group-hover:text-[#5E6AD2] transition-colors">{action.title}</h3>
                              {action.badge && (
                                <span className="px-2 py-0.5 bg-[#F59E0B]/20 text-[#F59E0B] text-xs rounded-full">
                                  {action.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-white/60 mt-1">{action.description}</p>
                          </div>
                          <Icon name="ChevronRight" className="w-5 h-5 text-white/40 group-hover:text-[#5E6AD2] group-hover:translate-x-1 transition-all duration-300" />
                        </div>
                      </GlassCard>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Activity & Top Candidates */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div
                className={`transition-all duration-1000 delay-100 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="Activity" className="w-5 h-5 text-[#10B981]" />
                    Recent Activity
                  </h2>

                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 ${activity.color}`}>
                          <Icon name={activity.icon} className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white/80 line-clamp-2">{activity.message}</p>
                          <p className="text-xs text-white/50 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/activity"
                    className="mt-6 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-white/70 hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    View all activity
                    <Icon name="ArrowRight" className="w-4 h-4" />
                  </Link>
                </GlassCard>
              </div>

              {/* Top Candidates */}
              <div
                className={`transition-all duration-1000 delay-200 ${visibleSections.content ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <GlassCard className="p-6">
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="Star" className="w-5 h-5 text-[#F59E0B]" />
                    Top Candidates
                  </h2>

                  <div className="space-y-4">
                    {topCandidates.map((candidate) => (
                      <Link
                        key={candidate.id}
                        to={`/candidates/${candidate.id}`}
                        className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group"
                      >
                        <img
                          src={candidate.image}
                          alt={candidate.name}
                          className="w-10 h-10 rounded-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + candidate.name.charAt(0);
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-white group-hover:text-[#5E6AD2] transition-colors truncate">{candidate.name}</div>
                          <div className="text-xs text-white/60 truncate">{candidate.role}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-[#10B981]">{candidate.matchScore}%</div>
                          <div className={`text-xs px-2 py-0.5 rounded-full ${
                            candidate.status === 'Interview' ? 'bg-[#10B981]/20 text-[#10B981]' :
                            candidate.status === 'Screening' ? 'bg-[#0EA5E9]/20 text-[#0EA5E9]' :
                            'bg-[#F59E0B]/20 text-[#F59E0B]'
                          }`}>
                            {candidate.status}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <Link
                    to="/candidates"
                    className="mt-6 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-white/70 hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    View all candidates
                    <Icon name="ArrowRight" className="w-4 h-4" />
                  </Link>
                </GlassCard>
              </div>

              {/* Help Card */}
              <GlassCard className="p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#0EA5E9]/20" />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center mb-4">
                    <Icon name="HelpCircle" className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-white mb-2">Need Help?</h3>
                  <p className="text-sm text-white/60 mb-4">Our support team is here to help you get the most out of HireAI.</p>
                  <Link
                    to="/support"
                    className="inline-flex items-center gap-2 text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors"
                  >
                    Contact Support
                    <Icon name="ArrowRight" className="w-4 h-4" />
                  </Link>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Dashboard;