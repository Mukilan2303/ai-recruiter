import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const CandidateDetailManager = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [isSavingFeedback, setIsSavingFeedback] = useState(false);
  const [expandedScreening, setExpandedScreening] = useState(null);

  const [feedbackForm, setFeedbackForm] = useState({
    rating: 0,
    recommendation: '',
    notes: '',
    skillFeedback: {}
  });

  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');

  const [candidate, setCandidate] = useState(null);
  const [screenings, setScreenings] = useState([]);
  const [jobMatches, setJobMatches] = useState([]);

  useEffect(() => {
    // TODO: connect API endpoint GET /api/candidates/:id
    // TODO: connect API endpoint GET /api/candidates/:id/screenings
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));

      const mockCandidate = {
        id: id,
        firstName: 'Sarah',
        lastName: 'Chen',
        email: 'sarah.chen@email.com',
        phone: '+1 (555) 234-5678',
        headline: 'Senior Frontend Engineer | React & TypeScript Expert',
        summary: 'Passionate frontend engineer with 8+ years of experience building scalable web applications. I specialize in React, TypeScript, and modern frontend architectures. Previously at Google and Stripe.',
        location: 'San Francisco, CA',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format',
        linkedIn: 'https://linkedin.com/in/sarahchen',
        github: 'https://github.com/sarahchen',
        portfolio: 'https://sarahchen.dev',
        openToWork: true,
        preferredWorkStyle: 'hybrid',
        expectedSalary: { min: 170000, max: 220000 },
        skills: [
          { name: 'React', level: 'expert', yearsOfExperience: 7 },
          { name: 'TypeScript', level: 'expert', yearsOfExperience: 6 },
          { name: 'JavaScript', level: 'expert', yearsOfExperience: 8 },
          { name: 'Node.js', level: 'advanced', yearsOfExperience: 5 },
          { name: 'GraphQL', level: 'advanced', yearsOfExperience: 4 },
          { name: 'Next.js', level: 'expert', yearsOfExperience: 4 },
          { name: 'Tailwind CSS', level: 'expert', yearsOfExperience: 3 },
          { name: 'AWS', level: 'intermediate', yearsOfExperience: 3 }
        ],
        experience: [
          {
            id: 1,
            title: 'Senior Frontend Engineer',
            company: 'Stripe',
            location: 'San Francisco, CA',
            startDate: '2021-06',
            endDate: null,
            current: true,
            description: 'Leading frontend development for the Stripe Dashboard. Built new payment analytics features that increased merchant engagement by 35%.'
          },
          {
            id: 2,
            title: 'Software Engineer',
            company: 'Google',
            location: 'Mountain View, CA',
            startDate: '2018-03',
            endDate: '2021-05',
            current: false,
            description: 'Worked on Google Cloud Console, implementing complex data visualization components and improving load times by 40%.'
          },
          {
            id: 3,
            title: 'Frontend Developer',
            company: 'Airbnb',
            location: 'San Francisco, CA',
            startDate: '2016-01',
            endDate: '2018-02',
            current: false,
            description: 'Developed responsive booking interfaces and contributed to the design system.'
          }
        ],
        education: [
          {
            id: 1,
            degree: 'Master of Science in Computer Science',
            school: 'Stanford University',
            year: '2015'
          },
          {
            id: 2,
            degree: 'Bachelor of Science in Computer Science',
            school: 'UC Berkeley',
            year: '2013'
          }
        ],
        appliedJobs: ['Senior Frontend Engineer', 'Tech Lead'],
        applicationDate: '2024-01-15',
        currentStage: 'Interview',
        overallMatchScore: 94
      };

      const mockScreenings = [
        {
          id: 1,
          jobTitle: 'Senior Frontend Engineer',
          completedAt: '2024-01-18',
          overallScore: 94,
          status: 'completed',
          subScores: {
            technical: 96,
            communication: 92,
            problemSolving: 95,
            cultureFit: 91
          },
          responses: [
            {
              id: 1,
              question: 'Tell us about yourself',
              type: 'video',
              duration: '2:34',
              score: 92,
              transcript: "Hi, I'm Sarah Chen, a senior frontend engineer with 8 years of experience. I've worked at companies like Google and Stripe, focusing on building scalable web applications. I'm passionate about creating intuitive user experiences and mentoring junior developers...",
              aiInsights: 'Strong introduction with clear career narrative. Demonstrated passion for the field and leadership qualities.'
            },
            {
              id: 2,
              question: 'Describe a challenging technical problem',
              type: 'video',
              duration: '4:12',
              score: 96,
              transcript: "At Stripe, we faced a significant performance challenge with our analytics dashboard. The page was loading slowly due to complex data aggregations. I led the effort to implement virtual scrolling, lazy loading, and optimized our GraphQL queries...",
              aiInsights: 'Excellent technical depth. Clear problem-solving methodology demonstrated. Strong leadership in technical decisions.'
            },
            {
              id: 3,
              question: 'How do you handle team conflicts?',
              type: 'video',
              duration: '3:05',
              score: 91,
              transcript: "I believe in addressing conflicts early and directly. In my last team, we had disagreements about architectural decisions. I organized a technical review meeting where everyone could present their perspectives...",
              aiInsights: 'Good conflict resolution approach. Shows emotional intelligence and collaborative mindset.'
            }
          ]
        }
      ];

      const mockJobMatches = [
        {
          id: 1,
          jobTitle: 'Senior Frontend Engineer',
          department: 'Engineering',
          matchScore: 94,
          breakdown: {
            skills: 96,
            experience: 95,
            culture: 91,
            salary: 88
          },
          highlights: [
            'React experience exceeds requirement by 2 years',
            'Previous experience at similar scale companies',
            'Strong technical screening score'
          ],
          gaps: [
            'Limited AWS experience',
            'Salary expectations slightly above budget'
          ]
        },
        {
          id: 2,
          jobTitle: 'Tech Lead - Frontend',
          department: 'Engineering',
          matchScore: 89,
          breakdown: {
            skills: 94,
            experience: 88,
            culture: 90,
            salary: 82
          },
          highlights: [
            'Strong leadership experience at Stripe',
            'Excellent technical foundation',
            'Mentoring experience'
          ],
          gaps: [
            'Would benefit from more formal leadership training',
            'Limited experience with team of 10+'
          ]
        }
      ];

      const mockNotes = [
        {
          id: 1,
          author: 'Michael Johnson',
          authorRole: 'Tech Lead',
          content: 'Had a great technical discussion. Very strong React fundamentals and system design thinking.',
          timestamp: '2024-01-19T14:30:00',
          type: 'interview'
        },
        {
          id: 2,
          author: 'Emily Rodriguez',
          authorRole: 'HR Manager',
          content: 'Excellent communication skills. Seems genuinely excited about our company mission.',
          timestamp: '2024-01-18T10:15:00',
          type: 'screening'
        }
      ];

      setCandidate(mockCandidate);
      setScreenings(mockScreenings);
      setJobMatches(mockJobMatches);
      setNotes(mockNotes);
      setIsLoading(false);
    };

    loadData();
  }, [id]);

  const handleAddNote = () => {
    if (newNote.trim()) {
      const note = {
        id: Date.now(),
        author: 'You',
        authorRole: 'Hiring Manager',
        content: newNote.trim(),
        timestamp: new Date().toISOString(),
        type: 'note'
      };
      setNotes(prev => [note, ...prev]);
      setNewNote('');
    }
  };

  const handleSubmitFeedback = async () => {
    setIsSavingFeedback(true);
    // TODO: connect API endpoint POST /api/feedback
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSavingFeedback(false);
    setShowFeedbackModal(false);
    setFeedbackForm({ rating: 0, recommendation: '', notes: '', skillFeedback: {} });
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-[#10B981]';
    if (score >= 80) return 'text-[#0EA5E9]';
    if (score >= 70) return 'text-[#F59E0B]';
    return 'text-[#EF4444]';
  };

  const getScoreBgColor = (score) => {
    if (score >= 90) return 'bg-[#10B981]';
    if (score >= 80) return 'bg-[#0EA5E9]';
    if (score >= 70) return 'bg-[#F59E0B]';
    return 'bg-[#EF4444]';
  };

  const getSkillLevelColor = (level) => {
    switch (level) {
      case 'expert': return 'bg-[#10B981] text-white';
      case 'advanced': return 'bg-[#0EA5E9] text-white';
      case 'intermediate': return 'bg-[#F59E0B] text-white';
      default: return 'bg-white/20 text-white';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Present';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading candidate profile...</p>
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

      {/* Breadcrumb & Actions */}
      <section className="relative pt-28 pb-4 md:pt-32 md:pb-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
              <Icon name="ChevronRight" className="w-4 h-4" />
              <Link to="/dashboard/candidates" className="hover:text-white transition-colors">Candidates</Link>
              <Icon name="ChevronRight" className="w-4 h-4" />
              <span className="text-white">{candidate.firstName} {candidate.lastName}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFeedbackModal(true)}
                className="px-4 py-2 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
              >
                <Icon name="MessageSquare" className="w-4 h-4" />
                Add Feedback
              </button>
              <button
                onClick={() => setShowScheduleModal(true)}
                className="px-4 py-2 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all flex items-center gap-2"
              >
                <Icon name="Calendar" className="w-4 h-4" />
                Schedule Interview
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Candidate Summary */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <GlassCard className="p-6 md:p-8">
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <img
                    src={candidate.avatar}
                    alt={`${candidate.firstName} ${candidate.lastName}`}
                    className="w-20 h-20 md:w-24 md:h-24 rounded-2xl object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/200x200/5E6AD2/ffffff?text=' + candidate.firstName.charAt(0);
                    }}
                  />
                  {candidate.openToWork && (
                    <div className="absolute -bottom-1 -right-1 px-2 py-0.5 bg-[#10B981] rounded-lg text-xs font-medium">
                      Open
                    </div>
                  )}
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white">
                    {candidate.firstName} {candidate.lastName}
                  </h1>
                  <p className="text-white/70 mt-1">{candidate.headline}</p>
                  <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-white/60">
                    <span className="flex items-center gap-1">
                      <Icon name="MapPin" className="w-4 h-4" />
                      {candidate.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Mail" className="w-4 h-4" />
                      {candidate.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Icon name="Phone" className="w-4 h-4" />
                      {candidate.phone}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    {candidate.linkedIn && (
                      <a href={candidate.linkedIn} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                        <Icon name="Linkedin" className="w-4 h-4 text-white/70" />
                      </a>
                    )}
                    {candidate.github && (
                      <a href={candidate.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                        <Icon name="Github" className="w-4 h-4 text-white/70" />
                      </a>
                    )}
                    {candidate.portfolio && (
                      <a href={candidate.portfolio} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                        <Icon name="Globe" className="w-4 h-4 text-white/70" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:ml-auto flex flex-wrap gap-4">
                <div className="p-4 bg-white/5 rounded-xl text-center min-w-[100px]">
                  <div className={`text-3xl font-bold ${getScoreColor(candidate.overallMatchScore)}`}>
                    {candidate.overallMatchScore}%
                  </div>
                  <div className="text-xs text-white/60 mt-1">Overall Match</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl text-center min-w-[100px]">
                  <div className="text-xl font-bold text-white">{candidate.currentStage}</div>
                  <div className="text-xs text-white/60 mt-1">Current Stage</div>
                </div>
                <div className="p-4 bg-white/5 rounded-xl text-center min-w-[100px]">
                  <div className="text-xl font-bold text-white">{formatDate(candidate.applicationDate)}</div>
                  <div className="text-xs text-white/60 mt-1">Applied</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mt-6 pt-6 border-t border-white/10 overflow-x-auto">
              {[
                { key: 'overview', label: 'Overview', icon: 'User' },
                { key: 'matches', label: 'Job Matches', icon: 'Target' },
                { key: 'screenings', label: 'Screenings', icon: 'ClipboardCheck' },
                { key: 'notes', label: 'Notes & Feedback', icon: 'MessageSquare' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.key
                      ? 'bg-[#5E6AD2] text-white'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon name={tab.icon} className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-6">
        <div className="container mx-auto px-4 md:px-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Summary */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="FileText" className="w-5 h-5 text-[#5E6AD2]" />
                    About
                  </h2>
                  <p className="text-white/70 leading-relaxed">{candidate.summary}</p>
                </GlassCard>

                {/* Skills */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="Code" className="w-5 h-5 text-[#0EA5E9]" />
                    Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-xl text-sm font-medium ${getSkillLevelColor(skill.level)}`}
                      >
                        {skill.name}
                        <span className="ml-1 opacity-70">• {skill.yearsOfExperience}y</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* Experience */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="Briefcase" className="w-5 h-5 text-[#10B981]" />
                    Experience
                  </h2>
                  <div className="space-y-6">
                    {candidate.experience.map((exp, index) => (
                      <div key={exp.id} className={`relative pl-6 ${index !== candidate.experience.length - 1 ? 'pb-6 border-l-2 border-white/10' : ''}`}>
                        <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-[#5E6AD2] -translate-x-[5px]"></div>
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                          <div>
                            <h3 className="font-semibold text-white">{exp.title}</h3>
                            <p className="text-white/70">{exp.company}</p>
                            <p className="text-sm text-white/50">{exp.location}</p>
                          </div>
                          <div className="text-sm text-white/60">
                            {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                          </div>
                        </div>
                        <p className="text-sm text-white/60 mt-2">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* Education */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="GraduationCap" className="w-5 h-5 text-[#F59E0B]" />
                    Education
                  </h2>
                  <div className="space-y-4">
                    {candidate.education.map((edu) => (
                      <div key={edu.id} className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-white">{edu.degree}</h3>
                          <p className="text-white/70">{edu.school}</p>
                        </div>
                        <span className="text-sm text-white/60">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <GlassCard className="p-6">
                  <h3 className="font-semibold text-white mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <button className="w-full py-3 bg-[#10B981]/20 text-[#10B981] rounded-xl font-medium hover:bg-[#10B981]/30 transition-colors flex items-center justify-center gap-2">
                      <Icon name="ThumbsUp" className="w-5 h-5" />
                      Advance to Next Stage
                    </button>
                    <button className="w-full py-3 bg-white/10 text-white rounded-xl font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                      <Icon name="Mail" className="w-5 h-5" />
                      Send Email
                    </button>
                    <button className="w-full py-3 bg-[#EF4444]/20 text-[#EF4444] rounded-xl font-medium hover:bg-[#EF4444]/30 transition-colors flex items-center justify-center gap-2">
                      <Icon name="ThumbsDown" className="w-5 h-5" />
                      Reject
                    </button>
                  </div>
                </GlassCard>

                {/* Job Preferences */}
                <GlassCard className="p-6">
                  <h3 className="font-semibold text-white mb-4">Preferences</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-white/60">Work Style</label>
                      <p className="font-medium text-white capitalize">{candidate.preferredWorkStyle}</p>
                    </div>
                    <div>
                      <label className="text-sm text-white/60">Expected Salary</label>
                      <p className="font-medium text-white">
                        ${(candidate.expectedSalary.min / 1000).toFixed(0)}k - ${(candidate.expectedSalary.max / 1000).toFixed(0)}k
                      </p>
                    </div>
                  </div>
                </GlassCard>

                {/* Applied Jobs */}
                <GlassCard className="p-6">
                  <h3 className="font-semibold text-white mb-4">Applied For</h3>
                  <div className="space-y-2">
                    {candidate.appliedJobs.map((job, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 bg-white/5 rounded-lg">
                        <Icon name="Briefcase" className="w-4 h-4 text-[#5E6AD2]" />
                        <span className="text-white/80 text-sm">{job}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {/* Job Matches Tab */}
          {activeTab === 'matches' && (
            <div className="space-y-6">
              <GlassCard className="p-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Icon name="Target" className="w-6 h-6 text-[#5E6AD2]" />
                  AI Match Insights
                </h2>

                <div className="space-y-6">
                  {jobMatches.map((match) => (
                    <div key={match.id} className="p-6 bg-white/5 rounded-2xl border border-white/10">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                        <div>
                          <h3 className="text-lg font-bold text-white">{match.jobTitle}</h3>
                          <p className="text-white/60">{match.department}</p>
                        </div>
                        <div className={`text-4xl font-bold ${getScoreColor(match.matchScore)}`}>
                          {match.matchScore}%
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-4 gap-4 mb-6">
                        {Object.entries(match.breakdown).map(([key, value]) => (
                          <div key={key} className="p-3 bg-white/5 rounded-xl text-center">
                            <div className={`text-xl font-bold ${getScoreColor(value)}`}>{value}%</div>
                            <div className="text-xs text-white/60 capitalize">{key}</div>
                          </div>
                        ))}
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-sm font-semibold text-[#10B981] mb-3 flex items-center gap-2">
                            <Icon name="ThumbsUp" className="w-4 h-4" />
                            Highlights
                          </h4>
                          <ul className="space-y-2">
                            {match.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                                <Icon name="Check" className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#F59E0B] mb-3 flex items-center gap-2">
                            <Icon name="AlertCircle" className="w-4 h-4" />
                            Areas to Explore
                          </h4>
                          <ul className="space-y-2">
                            {match.gaps.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                                <Icon name="ArrowRight" className="w-4 h-4 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {/* Screenings Tab */}
          {activeTab === 'screenings' && (
            <div className="space-y-6">
              {screenings.map((screening) => (
                <GlassCard key={screening.id} className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Icon name="ClipboardCheck" className="w-6 h-6 text-[#5E6AD2]" />
                        {screening.jobTitle} - Screening
                      </h2>
                      <p className="text-white/60">Completed {screening.completedAt}</p>
                    </div>
                    <div className={`text-3xl font-bold ${getScoreColor(screening.overallScore)}`}>
                      {screening.overallScore}%
                    </div>
                  </div>

                  {/* Sub-scores */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {Object.entries(screening.subScores).map(([key, value]) => (
                      <div key={key} className="p-4 bg-white/5 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-white/60 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className={`font-bold ${getScoreColor(value)}`}>{value}%</span>
                        </div>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                          <div className={`h-full ${getScoreBgColor(value)} rounded-full`} style={{ width: `${value}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Responses */}
                  <h3 className="font-semibold text-white mb-4">Screening Responses</h3>
                  <div className="space-y-4">
                    {screening.responses.map((response) => (
                      <div key={response.id} className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <div
                          className="flex items-center justify-between cursor-pointer"
                          onClick={() => setExpandedScreening(expandedScreening === response.id ? null : response.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-[#5E6AD2]/20 flex items-center justify-center">
                              <Icon name={response.type === 'video' ? 'Video' : 'Mic'} className="w-5 h-5 text-[#5E6AD2]" />
                            </div>
                            <div>
                              <h4 className="font-medium text-white">{response.question}</h4>
                              <p className="text-sm text-white/50">{response.type} • {response.duration}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className={`font-bold ${getScoreColor(response.score)}`}>{response.score}%</span>
                            <Icon name={expandedScreening === response.id ? 'ChevronUp' : 'ChevronDown'} className="w-5 h-5 text-white/50" />
                          </div>
                        </div>

                        {expandedScreening === response.id && (
                          <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                            <div>
                              <h5 className="text-sm font-semibold text-white/70 mb-2">Transcript</h5>
                              <p className="text-sm text-white/60 leading-relaxed">{response.transcript}</p>
                            </div>
                            <div className="p-3 bg-[#5E6AD2]/10 rounded-lg border border-[#5E6AD2]/30">
                              <h5 className="text-sm font-semibold text-[#5E6AD2] mb-1 flex items-center gap-1">
                                <Icon name="Sparkles" className="w-4 h-4" />
                                AI Insights
                              </h5>
                              <p className="text-sm text-white/70">{response.aiInsights}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {/* Notes & Feedback Tab */}
          {activeTab === 'notes' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <GlassCard className="p-6">
                  <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="MessageSquare" className="w-6 h-6 text-[#5E6AD2]" />
                    Notes & Feedback
                  </h2>

                  {/* Add Note */}
                  <div className="mb-6">
                    <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add a note about this candidate..."
                      rows={3}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                    />
                    <div className="flex justify-end mt-3">
                      <button
                        onClick={handleAddNote}
                        disabled={!newNote.trim()}
                        className="px-4 py-2 bg-[#5E6AD2] text-white rounded-lg font-medium hover:bg-[#5E6AD2]/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <Icon name="Plus" className="w-4 h-4" />
                        Add Note
                      </button>
                    </div>
                  </div>

                  {/* Notes List */}
                  <div className="space-y-4">
                    {notes.map((note) => (
                      <div key={note.id} className="p-4 bg-white/5 rounded-xl border border-white/10">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center text-sm font-bold">
                              {note.author.charAt(0)}
                            </div>
                            <div>
                              <span className="font-medium text-white">{note.author}</span>
                              <span className="text-white/50 text-sm ml-2">• {note.authorRole}</span>
                            </div>
                          </div>
                          <span className="text-xs text-white/50">{formatTimestamp(note.timestamp)}</span>
                        </div>
                        <p className="text-white/70">{note.content}</p>
                        <div className="mt-2">
                          <span className={`text-xs px-2 py-0.5 rounded-lg ${
                            note.type === 'interview' ? 'bg-[#10B981]/20 text-[#10B981]' :
                            note.type === 'screening' ? 'bg-[#0EA5E9]/20 text-[#0EA5E9]' :
                            'bg-white/10 text-white/60'
                          }`}>
                            {note.type}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>

              <div>
                <GlassCard className="p-6">
                  <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                    <Icon name="Sparkles" className="w-5 h-5 text-[#F59E0B]" />
                    Improve AI Matching
                  </h3>
                  <p className="text-sm text-white/60 mb-4">
                    Your feedback helps our AI learn and provide better candidate matches in the future.
                  </p>
                  <button
                    onClick={() => setShowFeedbackModal(true)}
                    className="w-full py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-medium hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all flex items-center justify-center gap-2"
                  >
                    <Icon name="MessageSquare" className="w-5 h-5" />
                    Provide Feedback
                  </button>
                </GlassCard>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Feedback Modal */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowFeedbackModal(false)} />
          <div className="relative w-full max-w-lg">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Provide Feedback</h3>
                <button
                  onClick={() => setShowFeedbackModal(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm text-white/70 mb-3">Overall Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setFeedbackForm(prev => ({ ...prev, rating: star }))}
                        className="p-1"
                      >
                        <Icon
                          name="Star"
                          className={`w-8 h-8 transition-colors ${star <= feedbackForm.rating ? 'text-[#F59E0B] fill-current' : 'text-white/30'}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-3">Recommendation</label>
                  <div className="flex gap-2">
                    {[
                      { value: 'strong_yes', label: 'Strong Yes', color: 'bg-[#10B981]' },
                      { value: 'yes', label: 'Yes', color: 'bg-[#0EA5E9]' },
                      { value: 'maybe', label: 'Maybe', color: 'bg-[#F59E0B]' },
                      { value: 'no', label: 'No', color: 'bg-[#EF4444]' }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFeedbackForm(prev => ({ ...prev, recommendation: option.value }))}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${feedbackForm.recommendation === option.value ? `${option.color} text-white` : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Notes</label>
                  <textarea
                    value={feedbackForm.notes}
                    onChange={(e) => setFeedbackForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={4}
                    placeholder="Share your thoughts on this candidate..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowFeedbackModal(false)}
                  className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitFeedback}
                  disabled={isSavingFeedback || !feedbackForm.rating}
                  className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSavingFeedback ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Icon name="Send" className="w-5 h-5" />
                      Submit Feedback
                    </>
                  )}
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowScheduleModal(false)} />
          <div className="relative w-full max-w-md">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Schedule Interview</h3>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="flex items-center gap-3 mb-6 p-3 bg-white/5 rounded-xl">
                <img
                  src={candidate.avatar}
                  alt={candidate.firstName}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + candidate.firstName.charAt(0);
                  }}
                />
                <div>
                  <div className="font-medium text-white">{candidate.firstName} {candidate.lastName}</div>
                  <div className="text-sm text-white/60">Senior Frontend Engineer</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-2">Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-2">Interview Type</label>
                  <select className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer">
                    <option value="video" className="bg-[#1a1a2e]">Video Call</option>
                    <option value="phone" className="bg-[#1a1a2e]">Phone</option>
                    <option value="onsite" className="bg-[#1a1a2e]">On-site</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all flex items-center justify-center gap-2"
                >
                  <Icon name="Calendar" className="w-5 h-5" />
                  Schedule
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default CandidateDetailManager;