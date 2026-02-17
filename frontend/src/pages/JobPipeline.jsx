import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const JobPipeline = () => {
  const { id } = useParams();
  const [visibleSections, setVisibleSections] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showInterviewModal, setShowInterviewModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [draggedCandidate, setDraggedCandidate] = useState(null);
  const [dragOverStage, setDragOverStage] = useState(null);
  const sectionRefs = useRef({});

  const [pipeline, setPipeline] = useState({
    sourced: [],
    applied: [],
    screened: [],
    shortlisted: [],
    interview: [],
    offer: [],
    hired: [],
    rejected: []
  });

  const [feedbackForm, setFeedbackForm] = useState({
    rating: 0,
    notes: '',
    recommendation: ''
  });

  const [interviewForm, setInterviewForm] = useState({
    date: '',
    time: '',
    type: 'video',
    interviewers: []
  });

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
    // TODO: connect API endpoint GET /api/jobs/:id
    // TODO: connect API endpoint GET /api/jobs/:jobId/pipeline
    // TODO: connect API endpoint GET /api/jobs/:jobId/matches
    
    const mockPipeline = {
      sourced: [
        {
          id: 1,
          name: 'Alex Thompson',
          email: 'alex.t@email.com',
          matchScore: 96,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'TypeScript', 'Node.js'],
          experience: '7 years',
          notes: 'Strong technical background, worked at top companies.',
          appliedDate: '2024-01-18'
        },
        {
          id: 2,
          name: 'Maria Garcia',
          email: 'maria.g@email.com',
          matchScore: 91,
          screeningStatus: 'pending',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'Vue', 'CSS'],
          experience: '5 years',
          notes: '',
          appliedDate: '2024-01-19'
        }
      ],
      applied: [
        {
          id: 3,
          name: 'James Wilson',
          email: 'james.w@email.com',
          matchScore: 88,
          screeningStatus: 'in_progress',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'Redux', 'GraphQL'],
          experience: '6 years',
          notes: 'Interesting portfolio projects.',
          appliedDate: '2024-01-17'
        },
        {
          id: 4,
          name: 'Sarah Chen',
          email: 'sarah.c@email.com',
          matchScore: 94,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'TypeScript', 'Testing'],
          experience: '8 years',
          notes: 'Ex-Google engineer, excellent references.',
          appliedDate: '2024-01-16'
        },
        {
          id: 5,
          name: 'Michael Brown',
          email: 'michael.b@email.com',
          matchScore: 82,
          screeningStatus: 'pending',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format',
          skills: ['JavaScript', 'React', 'CSS'],
          experience: '4 years',
          notes: '',
          appliedDate: '2024-01-18'
        }
      ],
      screened: [
        {
          id: 6,
          name: 'Emily Davis',
          email: 'emily.d@email.com',
          matchScore: 89,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'Next.js', 'Tailwind'],
          experience: '5 years',
          notes: 'Great communication skills demonstrated in screening.',
          appliedDate: '2024-01-14'
        }
      ],
      shortlisted: [
        {
          id: 7,
          name: 'David Lee',
          email: 'david.l@email.com',
          matchScore: 93,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'TypeScript', 'AWS'],
          experience: '6 years',
          notes: 'Technical skills verified, culture fit looks good.',
          appliedDate: '2024-01-12'
        },
        {
          id: 8,
          name: 'Lisa Johnson',
          email: 'lisa.j@email.com',
          matchScore: 90,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'Node.js', 'MongoDB'],
          experience: '7 years',
          notes: 'Full-stack capable, leadership experience.',
          appliedDate: '2024-01-13'
        }
      ],
      interview: [
        {
          id: 9,
          name: 'Robert Martinez',
          email: 'robert.m@email.com',
          matchScore: 92,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'TypeScript', 'System Design'],
          experience: '9 years',
          notes: 'Interview scheduled for Jan 22.',
          appliedDate: '2024-01-10',
          interviewDate: '2024-01-22',
          interviewTime: '10:00 AM'
        }
      ],
      offer: [
        {
          id: 10,
          name: 'Jennifer Taylor',
          email: 'jennifer.t@email.com',
          matchScore: 95,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format',
          skills: ['React', 'TypeScript', 'Leadership'],
          experience: '8 years',
          notes: 'Offer sent: $175k + equity. Awaiting response.',
          appliedDate: '2024-01-08'
        }
      ],
      hired: [],
      rejected: [
        {
          id: 11,
          name: 'Kevin White',
          email: 'kevin.w@email.com',
          matchScore: 65,
          screeningStatus: 'completed',
          avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&auto=format',
          skills: ['JavaScript', 'HTML', 'CSS'],
          experience: '2 years',
          notes: 'Insufficient experience for senior role.',
          appliedDate: '2024-01-15'
        }
      ]
    };

    setTimeout(() => {
      setPipeline(mockPipeline);
      setIsLoading(false);
    }, 800);
  }, [id]);

  const job = {
    id: 1,
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'San Francisco, CA',
    locationType: 'Hybrid',
    employmentType: 'Full-time',
    salaryMin: 150000,
    salaryMax: 200000,
    status: 'active',
    postedDate: '2024-01-15',
    owner: 'Sarah Chen'
  };

  const stages = [
    { key: 'sourced', label: 'Sourced', color: 'bg-[#6B7280]', icon: 'Search' },
    { key: 'applied', label: 'Applied', color: 'bg-[#5E6AD2]', icon: 'FileText' },
    { key: 'screened', label: 'Screened', color: 'bg-[#0EA5E9]', icon: 'CheckCircle' },
    { key: 'shortlisted', label: 'Shortlisted', color: 'bg-[#8B5CF6]', icon: 'Star' },
    { key: 'interview', label: 'Interview', color: 'bg-[#F59E0B]', icon: 'Calendar' },
    { key: 'offer', label: 'Offer', color: 'bg-[#10B981]', icon: 'Gift' },
    { key: 'hired', label: 'Hired', color: 'bg-[#059669]', icon: 'UserCheck' },
    { key: 'rejected', label: 'Rejected', color: 'bg-[#EF4444]', icon: 'UserX' }
  ];

  const totalCandidates = Object.values(pipeline).flat().length;
  const avgMatchScore = Math.round(
    Object.values(pipeline).flat().reduce((acc, c) => acc + c.matchScore, 0) / totalCandidates || 0
  );

  const handleDragStart = (e, candidate, fromStage) => {
    setDraggedCandidate({ candidate, fromStage });
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, stage) => {
    e.preventDefault();
    setDragOverStage(stage);
  };

  const handleDragLeave = () => {
    setDragOverStage(null);
  };

  const handleDrop = (e, toStage) => {
    e.preventDefault();
    setDragOverStage(null);

    if (draggedCandidate && draggedCandidate.fromStage !== toStage) {
      // TODO: connect API endpoint PATCH /api/pipeline/:id
      setPipeline(prev => {
        const newPipeline = { ...prev };
        newPipeline[draggedCandidate.fromStage] = newPipeline[draggedCandidate.fromStage].filter(
          c => c.id !== draggedCandidate.candidate.id
        );
        newPipeline[toStage] = [...newPipeline[toStage], draggedCandidate.candidate];
        return newPipeline;
      });
    }
    setDraggedCandidate(null);
  };

  const handleScheduleInterview = () => {
    if (selectedCandidate && interviewForm.date && interviewForm.time) {
      // TODO: connect API endpoint
      setPipeline(prev => {
        const newPipeline = { ...prev };
        Object.keys(newPipeline).forEach(stage => {
          newPipeline[stage] = newPipeline[stage].map(c =>
            c.id === selectedCandidate.id
              ? { ...c, interviewDate: interviewForm.date, interviewTime: interviewForm.time }
              : c
          );
        });
        return newPipeline;
      });
      setShowInterviewModal(false);
      setInterviewForm({ date: '', time: '', type: 'video', interviewers: [] });
    }
  };

  const handleSubmitFeedback = () => {
    if (selectedCandidate && feedbackForm.rating > 0) {
      // TODO: connect API endpoint POST /api/feedback
      setPipeline(prev => {
        const newPipeline = { ...prev };
        Object.keys(newPipeline).forEach(stage => {
          newPipeline[stage] = newPipeline[stage].map(c =>
            c.id === selectedCandidate.id
              ? { ...c, notes: c.notes + '\n' + feedbackForm.notes, feedback: feedbackForm }
              : c
          );
        });
        return newPipeline;
      });
      setShowFeedbackModal(false);
      setFeedbackForm({ rating: 0, notes: '', recommendation: '' });
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-[#10B981] bg-[#10B981]/20';
    if (score >= 80) return 'text-[#0EA5E9] bg-[#0EA5E9]/20';
    if (score >= 70) return 'text-[#F59E0B] bg-[#F59E0B]/20';
    return 'text-[#EF4444] bg-[#EF4444]/20';
  };

  const getScreeningBadge = (status) => {
    switch (status) {
      case 'completed':
        return { color: 'bg-[#10B981]/20 text-[#10B981]', text: 'Screened', icon: 'CheckCircle' };
      case 'in_progress':
        return { color: 'bg-[#F59E0B]/20 text-[#F59E0B]', text: 'In Progress', icon: 'Clock' };
      case 'pending':
        return { color: 'bg-white/20 text-white/70', text: 'Pending', icon: 'Circle' };
      default:
        return { color: 'bg-white/20 text-white/70', text: 'Unknown', icon: 'HelpCircle' };
    }
  };

  const interviewers = [
    { id: 1, name: 'Sarah Chen', role: 'VP of Engineering' },
    { id: 2, name: 'Michael Johnson', role: 'Tech Lead' },
    { id: 3, name: 'Emily Rodriguez', role: 'Senior Engineer' },
    { id: 4, name: 'David Kim', role: 'HR Manager' }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading pipeline...</p>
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

      {/* Job Summary Header */}
      <section
        id="summary"
        ref={(el) => (sectionRefs.current.summary = el)}
        className="relative pt-28 pb-4 md:pt-32 md:pb-6"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            <Icon name="ChevronRight" className="w-4 h-4" />
            <Link to="/dashboard/jobs" className="hover:text-white transition-colors">Jobs</Link>
            <Icon name="ChevronRight" className="w-4 h-4" />
            <span className="text-white">Pipeline</span>
          </div>

          <div
            className={`transition-all duration-1000 ${visibleSections.summary ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <GlassCard className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center flex-shrink-0">
                    <Icon name="Briefcase" className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white">{job.title}</h1>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-white/60">
                      <span className="flex items-center gap-1">
                        <Icon name="Building2" className="w-4 h-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon name="MapPin" className="w-4 h-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon name="User" className="w-4 h-4" />
                        {job.owner}
                      </span>
                      <span className="px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] rounded-lg text-xs font-medium">
                        {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{totalCandidates}</div>
                    <div className="text-xs text-white/50">Candidates</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#10B981]">{avgMatchScore}%</div>
                    <div className="text-xs text-white/50">Avg Match</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#F59E0B]">{pipeline.interview.length}</div>
                    <div className="text-xs text-white/50">Interviews</div>
                  </div>
                  <Link
                    to={`/dashboard/jobs/${id}/edit`}
                    className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-colors"
                  >
                    <Icon name="Settings" className="w-5 h-5 text-white" />
                  </Link>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Pipeline Kanban */}
      <section
        id="pipeline"
        ref={(el) => (sectionRefs.current.pipeline = el)}
        className="py-6"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div
            className={`transition-all duration-1000 ${visibleSections.pipeline ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Icon name="Kanban" className="w-5 h-5 text-[#5E6AD2]" />
                Candidate Pipeline
              </h2>
              <p className="text-sm text-white/50">Drag candidates between stages</p>
            </div>

            <div className="overflow-x-auto pb-4">
              <div className="flex gap-4" style={{ minWidth: 'max-content' }}>
                {stages.map((stage) => (
                  <div
                    key={stage.key}
                    className={`w-72 flex-shrink-0 transition-all duration-300 ${
                      dragOverStage === stage.key ? 'scale-[1.02]' : ''
                    }`}
                    onDragOver={(e) => handleDragOver(e, stage.key)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, stage.key)}
                  >
                    <GlassCard
                      className={`p-4 min-h-[400px] ${
                        dragOverStage === stage.key ? 'border-[#5E6AD2] bg-[#5E6AD2]/10' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg ${stage.color} flex items-center justify-center`}>
                            <Icon name={stage.icon} className="w-4 h-4 text-white" />
                          </div>
                          <span className="font-semibold text-white">{stage.label}</span>
                        </div>
                        <span className="px-2 py-0.5 bg-white/10 rounded-lg text-xs text-white/70">
                          {pipeline[stage.key].length}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {pipeline[stage.key].map((candidate) => (
                          <div
                            key={candidate.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, candidate, stage.key)}
                            onClick={() => setSelectedCandidate(candidate)}
                            className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 cursor-grab active:cursor-grabbing transition-all duration-300 group"
                          >
                            <div className="flex items-start gap-3">
                              <img
                                src={candidate.avatar}
                                alt={candidate.name}
                                className="w-10 h-10 rounded-full object-cover"
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + candidate.name.charAt(0);
                                }}
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h4 className="font-medium text-white truncate group-hover:text-[#5E6AD2] transition-colors">
                                    {candidate.name}
                                  </h4>
                                  <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${getScoreColor(candidate.matchScore)}`}>
                                    {candidate.matchScore}%
                                  </span>
                                </div>
                                <p className="text-xs text-white/50 truncate">{candidate.experience}</p>
                                <div className="flex flex-wrap gap-1 mt-2">
                                  {candidate.skills.slice(0, 2).map((skill, idx) => (
                                    <span key={idx} className="px-1.5 py-0.5 bg-[#5E6AD2]/20 text-[#5E6AD2] text-xs rounded">
                                      {skill}
                                    </span>
                                  ))}
                                  {candidate.skills.length > 2 && (
                                    <span className="px-1.5 py-0.5 bg-white/10 text-white/60 text-xs rounded">
                                      +{candidate.skills.length - 2}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2 mt-2">
                                  {(() => {
                                    const badge = getScreeningBadge(candidate.screeningStatus);
                                    return (
                                      <span className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-xs ${badge.color}`}>
                                        <Icon name={badge.icon} className="w-3 h-3" />
                                        {badge.text}
                                      </span>
                                    );
                                  })()}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}

                        {pipeline[stage.key].length === 0 && (
                          <div className="py-8 text-center text-white/40 text-sm">
                            <Icon name="Users" className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            No candidates
                          </div>
                        )}
                      </div>
                    </GlassCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Candidate Panel */}
      {selectedCandidate && (
        <section className="py-6">
          <div className="container mx-auto px-4 md:px-6">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Candidate Details</h2>
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-4 mb-6">
                    <img
                      src={selectedCandidate.avatar}
                      alt={selectedCandidate.name}
                      className="w-16 h-16 rounded-xl object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + selectedCandidate.name.charAt(0);
                      }}
                    />
                    <div>
                      <h3 className="text-xl font-bold text-white">{selectedCandidate.name}</h3>
                      <p className="text-white/60">{selectedCandidate.email}</p>
                      <p className="text-sm text-white/50 mt-1">{selectedCandidate.experience} experience</p>
                    </div>
                    <div className={`ml-auto px-3 py-1.5 rounded-xl font-bold ${getScoreColor(selectedCandidate.matchScore)}`}>
                      {selectedCandidate.matchScore}% Match
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-white/70 mb-3">Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedCandidate.skills.map((skill, idx) => (
                        <span key={idx} className="px-3 py-1.5 bg-[#5E6AD2]/20 text-[#5E6AD2] rounded-lg text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedCandidate.notes && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white/70 mb-3">Notes</h4>
                      <p className="text-white/80 bg-white/5 rounded-xl p-4 whitespace-pre-wrap">
                        {selectedCandidate.notes}
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <button
                    onClick={() => setShowInterviewModal(true)}
                    className="w-full py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon name="Calendar" className="w-5 h-5" />
                    Schedule Interview
                  </button>

                  <button
                    onClick={() => setShowFeedbackModal(true)}
                    className="w-full py-3 bg-white/10 border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon name="MessageSquare" className="w-5 h-5" />
                    Add Feedback
                  </button>

                  <Link
                    to={`/candidates/${selectedCandidate.id}`}
                    className="w-full py-3 bg-white/10 border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Icon name="User" className="w-5 h-5" />
                    View Full Profile
                  </Link>

                  <div className="pt-4 border-t border-white/10">
                    <h4 className="text-sm font-semibold text-white/70 mb-3">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="py-2 px-3 bg-[#10B981]/20 text-[#10B981] rounded-lg text-sm font-medium hover:bg-[#10B981]/30 transition-colors flex items-center justify-center gap-1">
                        <Icon name="ThumbsUp" className="w-4 h-4" />
                        Advance
                      </button>
                      <button className="py-2 px-3 bg-[#EF4444]/20 text-[#EF4444] rounded-lg text-sm font-medium hover:bg-[#EF4444]/30 transition-colors flex items-center justify-center gap-1">
                        <Icon name="ThumbsDown" className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      )}

      {/* Interview Modal */}
      {showInterviewModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowInterviewModal(false)} />
          <div className="relative w-full max-w-md">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Schedule Interview</h3>
                <button
                  onClick={() => setShowInterviewModal(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="flex items-center gap-3 mb-6 p-3 bg-white/5 rounded-xl">
                <img
                  src={selectedCandidate.avatar}
                  alt={selectedCandidate.name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + selectedCandidate.name.charAt(0);
                  }}
                />
                <div>
                  <div className="font-medium text-white">{selectedCandidate.name}</div>
                  <div className="text-sm text-white/60">{job.title}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Date</label>
                  <input
                    type="date"
                    value={interviewForm.date}
                    onChange={(e) => setInterviewForm(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Time</label>
                  <input
                    type="time"
                    value={interviewForm.time}
                    onChange={(e) => setInterviewForm(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Interview Type</label>
                  <select
                    value={interviewForm.type}
                    onChange={(e) => setInterviewForm(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                  >
                    <option value="video" className="bg-[#1a1a2e]">Video Call</option>
                    <option value="phone" className="bg-[#1a1a2e]">Phone</option>
                    <option value="onsite" className="bg-[#1a1a2e]">On-site</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Interviewers</label>
                  <div className="space-y-2">
                    {interviewers.map((interviewer) => (
                      <label key={interviewer.id} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg cursor-pointer hover:bg-white/10 transition-colors">
                        <input
                          type="checkbox"
                          checked={interviewForm.interviewers.includes(interviewer.id)}
                          onChange={(e) => {
                            setInterviewForm(prev => ({
                              ...prev,
                              interviewers: e.target.checked
                                ? [...prev.interviewers, interviewer.id]
                                : prev.interviewers.filter(id => id !== interviewer.id)
                            }));
                          }}
                          className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#5E6AD2] focus:ring-[#5E6AD2]"
                        />
                        <div>
                          <div className="text-sm text-white">{interviewer.name}</div>
                          <div className="text-xs text-white/50">{interviewer.role}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowInterviewModal(false)}
                  className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleScheduleInterview}
                  className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all"
                >
                  Schedule
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Feedback Modal */}
      {showFeedbackModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowFeedbackModal(false)} />
          <div className="relative w-full max-w-md">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Add Feedback</h3>
                <button
                  onClick={() => setShowFeedbackModal(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="flex items-center gap-3 mb-6 p-3 bg-white/5 rounded-xl">
                <img
                  src={selectedCandidate.avatar}
                  alt={selectedCandidate.name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + selectedCandidate.name.charAt(0);
                  }}
                />
                <div>
                  <div className="font-medium text-white">{selectedCandidate.name}</div>
                  <div className="text-sm text-white/60">{job.title}</div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setFeedbackForm(prev => ({ ...prev, rating: star }))}
                        className="p-2"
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
                  <label className="block text-sm text-white/70 mb-2">Recommendation</label>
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
                  className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all"
                >
                  Submit Feedback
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

export default JobPipeline;