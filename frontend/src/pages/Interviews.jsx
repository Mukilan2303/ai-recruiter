import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const Interviews = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [filterJob, setFilterJob] = useState('all');
  const [filterCandidate, setFilterCandidate] = useState('');
  const [interviews, setInterviews] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  const [scheduleForm, setScheduleForm] = useState({
    candidateId: '',
    jobId: '',
    date: '',
    time: '',
    duration: '60',
    type: 'video',
    meetingLink: '',
    participants: [],
    notes: ''
  });

  const jobs = [
    { id: 1, title: 'Senior Frontend Engineer' },
    { id: 2, title: 'Product Manager' },
    { id: 3, title: 'UX Designer' },
    { id: 4, title: 'DevOps Engineer' }
  ];

  const candidates = [
    { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format' },
    { id: 2, name: 'Marcus Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format' },
    { id: 3, name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' },
    { id: 4, name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format' },
    { id: 5, name: 'Lisa Thompson', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format' }
  ];

  const teamMembers = [
    { id: 1, name: 'Michael Chen', role: 'Tech Lead', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&auto=format' },
    { id: 2, name: 'Jennifer Walsh', role: 'Hiring Manager', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format' },
    { id: 3, name: 'Robert Martinez', role: 'Senior Engineer', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&auto=format' },
    { id: 4, name: 'Amanda Lee', role: 'HR Manager', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&auto=format' }
  ];

  useEffect(() => {
    // TODO: connect API endpoint GET /api/interviews
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));

      const mockInterviews = [
        {
          id: 1,
          candidate: { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format' },
          job: { id: 1, title: 'Senior Frontend Engineer' },
          date: '2024-01-25',
          time: '10:00',
          duration: 60,
          type: 'video',
          meetingLink: 'https://meet.google.com/abc-defg-hij',
          participants: [
            { id: 1, name: 'Michael Chen', role: 'Tech Lead', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&auto=format' },
            { id: 2, name: 'Jennifer Walsh', role: 'Hiring Manager', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'scheduled',
          round: 'Technical',
          notes: 'Focus on system design and React architecture'
        },
        {
          id: 2,
          candidate: { id: 2, name: 'Marcus Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format' },
          job: { id: 2, title: 'Product Manager' },
          date: '2024-01-25',
          time: '14:00',
          duration: 45,
          type: 'video',
          meetingLink: 'https://zoom.us/j/123456789',
          participants: [
            { id: 2, name: 'Jennifer Walsh', role: 'Hiring Manager', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'scheduled',
          round: 'Culture Fit',
          notes: 'Discuss leadership experience and product vision'
        },
        {
          id: 3,
          candidate: { id: 3, name: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format' },
          job: { id: 3, title: 'UX Designer' },
          date: '2024-01-26',
          time: '11:00',
          duration: 60,
          type: 'onsite',
          meetingLink: '',
          participants: [
            { id: 4, name: 'Amanda Lee', role: 'HR Manager', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&auto=format' },
            { id: 1, name: 'Michael Chen', role: 'Tech Lead', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'scheduled',
          round: 'Portfolio Review',
          notes: 'Review design portfolio and case studies'
        },
        {
          id: 4,
          candidate: { id: 4, name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format' },
          job: { id: 4, title: 'DevOps Engineer' },
          date: '2024-01-27',
          time: '09:00',
          duration: 90,
          type: 'video',
          meetingLink: 'https://meet.google.com/xyz-abcd-efg',
          participants: [
            { id: 3, name: 'Robert Martinez', role: 'Senior Engineer', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&auto=format' },
            { id: 1, name: 'Michael Chen', role: 'Tech Lead', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'scheduled',
          round: 'Technical Deep Dive',
          notes: 'AWS, Kubernetes, CI/CD pipeline discussion'
        },
        {
          id: 5,
          candidate: { id: 5, name: 'Lisa Thompson', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format' },
          job: { id: 1, title: 'Senior Frontend Engineer' },
          date: '2024-01-20',
          time: '15:00',
          duration: 60,
          type: 'video',
          meetingLink: 'https://meet.google.com/past-interview',
          participants: [
            { id: 1, name: 'Michael Chen', role: 'Tech Lead', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'completed',
          round: 'Technical',
          notes: 'Strong React skills, good communication',
          feedback: {
            rating: 4,
            recommendation: 'yes',
            comments: 'Excellent technical skills, proceed to next round'
          }
        },
        {
          id: 6,
          candidate: { id: 1, name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format' },
          job: { id: 1, title: 'Senior Frontend Engineer' },
          date: '2024-01-18',
          time: '10:00',
          duration: 45,
          type: 'phone',
          meetingLink: '',
          participants: [
            { id: 4, name: 'Amanda Lee', role: 'HR Manager', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'completed',
          round: 'Phone Screen',
          notes: 'Initial screening call',
          feedback: {
            rating: 5,
            recommendation: 'strong_yes',
            comments: 'Outstanding candidate, highly recommend for technical round'
          }
        },
        {
          id: 7,
          candidate: { id: 2, name: 'Marcus Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format' },
          job: { id: 2, title: 'Product Manager' },
          date: '2024-01-19',
          time: '11:00',
          duration: 60,
          type: 'video',
          meetingLink: '',
          participants: [
            { id: 2, name: 'Jennifer Walsh', role: 'Hiring Manager', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format' }
          ],
          status: 'completed',
          round: 'Initial Screen',
          notes: 'Product sense evaluation',
          feedback: {
            rating: 4,
            recommendation: 'yes',
            comments: 'Good product intuition, solid experience'
          }
        }
      ];

      setInterviews(mockInterviews);
      setIsLoading(false);
    };

    loadData();
  }, []);

  const upcomingInterviews = interviews.filter(i => i.status === 'scheduled');
  const pastInterviews = interviews.filter(i => i.status === 'completed');

  const filteredUpcoming = upcomingInterviews.filter(i => {
    const matchesJob = filterJob === 'all' || i.job.id.toString() === filterJob;
    const matchesCandidate = !filterCandidate || i.candidate.name.toLowerCase().includes(filterCandidate.toLowerCase());
    return matchesJob && matchesCandidate;
  });

  const filteredPast = pastInterviews.filter(i => {
    const matchesJob = filterJob === 'all' || i.job.id.toString() === filterJob;
    const matchesCandidate = !filterCandidate || i.candidate.name.toLowerCase().includes(filterCandidate.toLowerCase());
    return matchesJob && matchesCandidate;
  });

  const handleScheduleInterview = async () => {
    if (!scheduleForm.candidateId || !scheduleForm.jobId || !scheduleForm.date || !scheduleForm.time) {
      return;
    }

    setIsSaving(true);
    // TODO: connect API endpoint POST /api/interviews
    await new Promise(resolve => setTimeout(resolve, 1000));

    const selectedCandidate = candidates.find(c => c.id.toString() === scheduleForm.candidateId);
    const selectedJob = jobs.find(j => j.id.toString() === scheduleForm.jobId);
    const selectedParticipants = teamMembers.filter(t => scheduleForm.participants.includes(t.id.toString()));

    const newInterview = {
      id: Date.now(),
      candidate: selectedCandidate,
      job: selectedJob,
      date: scheduleForm.date,
      time: scheduleForm.time,
      duration: parseInt(scheduleForm.duration),
      type: scheduleForm.type,
      meetingLink: scheduleForm.meetingLink,
      participants: selectedParticipants,
      status: 'scheduled',
      round: 'Interview',
      notes: scheduleForm.notes
    };

    setInterviews(prev => [newInterview, ...prev]);
    setIsSaving(false);
    setShowScheduleModal(false);
    setScheduleForm({
      candidateId: '',
      jobId: '',
      date: '',
      time: '',
      duration: '60',
      type: 'video',
      meetingLink: '',
      participants: [],
      notes: ''
    });
  };

  const toggleParticipant = (participantId) => {
    setScheduleForm(prev => ({
      ...prev,
      participants: prev.participants.includes(participantId)
        ? prev.participants.filter(id => id !== participantId)
        : [...prev.participants, participantId]
    }));
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return 'Video';
      case 'phone': return 'Phone';
      case 'onsite': return 'Building2';
      default: return 'Calendar';
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'video': return 'bg-[#5E6AD2]/20 text-[#5E6AD2]';
      case 'phone': return 'bg-[#0EA5E9]/20 text-[#0EA5E9]';
      case 'onsite': return 'bg-[#10B981]/20 text-[#10B981]';
      default: return 'bg-white/20 text-white';
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-[#10B981]';
    if (rating >= 3) return 'text-[#F59E0B]';
    return 'text-[#EF4444]';
  };

  const todayInterviews = upcomingInterviews.filter(i => {
    const today = new Date().toISOString().split('T')[0];
    return i.date === today;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading interviews...</p>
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

      {/* Page Header */}
      <section className="relative pt-28 pb-6 md:pt-32 md:pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-white/60 text-sm mb-2">
                <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
                <Icon name="ChevronRight" className="w-4 h-4" />
                <span className="text-white">Interviews</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Interview Schedule</h1>
              <p className="text-white/60 mt-1">Manage and schedule interviews across all positions</p>
            </div>

            <button
              onClick={() => setShowScheduleModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <Icon name="Plus" className="w-5 h-5" />
              Schedule Interview
            </button>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <GlassCard className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#7C3AED] flex items-center justify-center">
                  <Icon name="CalendarDays" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{todayInterviews.length}</div>
                  <div className="text-xs text-white/60">Today</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#06B6D4] flex items-center justify-center">
                  <Icon name="Clock" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{upcomingInterviews.length}</div>
                  <div className="text-xs text-white/60">Upcoming</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center">
                  <Icon name="CheckCircle" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{pastInterviews.length}</div>
                  <div className="text-xs text-white/60">Completed</div>
                </div>
              </div>
            </GlassCard>
            <GlassCard className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EF4444] flex items-center justify-center">
                  <Icon name="Users" className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white">{new Set(interviews.map(i => i.candidate.id)).size}</div>
                  <div className="text-xs text-white/60">Candidates</div>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <GlassCard className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="text"
                  placeholder="Search by candidate name..."
                  value={filterCandidate}
                  onChange={(e) => setFilterCandidate(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                />
              </div>
              <select
                value={filterJob}
                onChange={(e) => setFilterJob(e.target.value)}
                className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer min-w-[200px]"
              >
                <option value="all" className="bg-[#1a1a2e]">All Jobs</option>
                {jobs.map(job => (
                  <option key={job.id} value={job.id.toString()} className="bg-[#1a1a2e]">{job.title}</option>
                ))}
              </select>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activeTab === 'upcoming'
                ? 'bg-[#5E6AD2] text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon name="Calendar" className="w-4 h-4" />
              Upcoming ({filteredUpcoming.length})
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${activeTab === 'past'
                ? 'bg-[#5E6AD2] text-white'
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon name="History" className="w-4 h-4" />
              Past ({filteredPast.length})
            </button>
          </div>
        </div>
      </section>

      {/* Interview Lists */}
      <section className="py-6">
        <div className="container mx-auto px-4 md:px-6">
          {activeTab === 'upcoming' && (
            <div className="space-y-4">
              {filteredUpcoming.length > 0 ? (
                filteredUpcoming.map((interview) => (
                  <GlassCard key={interview.id} className="p-6 hover:scale-[1.01] transition-transform duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <img
                          src={interview.candidate.avatar}
                          alt={interview.candidate.name}
                          className="w-14 h-14 rounded-xl object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + interview.candidate.name.charAt(0);
                          }}
                        />
                        <div>
                          <h3 className="text-lg font-bold text-white">{interview.candidate.name}</h3>
                          <p className="text-white/60">{interview.job.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-2 py-0.5 bg-[#5E6AD2]/20 text-[#5E6AD2] text-xs rounded-lg">
                              {interview.round}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 lg:gap-8">
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">{formatDate(interview.date)}</div>
                          <div className="text-sm text-white/60">{formatTime(interview.time)}</div>
                        </div>

                        <div className="text-center">
                          <div className="text-lg font-bold text-white">{interview.duration} min</div>
                          <div className="text-sm text-white/60">Duration</div>
                        </div>

                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${getTypeColor(interview.type)}`}>
                          <Icon name={getTypeIcon(interview.type)} className="w-4 h-4" />
                          <span className="text-sm font-medium capitalize">{interview.type}</span>
                        </div>

                        <div className="flex -space-x-2">
                          {interview.participants.map((participant) => (
                            <img
                              key={participant.id}
                              src={participant.avatar}
                              alt={participant.name}
                              title={participant.name}
                              className="w-8 h-8 rounded-full object-cover border-2 border-white/20"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + participant.name.charAt(0);
                              }}
                            />
                          ))}
                        </div>

                        <div className="flex items-center gap-2">
                          {interview.meetingLink && (
                            <a
                              href={interview.meetingLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 bg-[#10B981]/20 text-[#10B981] rounded-lg hover:bg-[#10B981]/30 transition-colors"
                              title="Join Meeting"
                            >
                              <Icon name="Video" className="w-5 h-5" />
                            </a>
                          )}
                          <Link
                            to={`/dashboard/candidates/${interview.candidate.id}`}
                            className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                            title="View Candidate"
                          >
                            <Icon name="User" className="w-5 h-5" />
                          </Link>
                          <button
                            className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                            title="More Actions"
                          >
                            <Icon name="MoreVertical" className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {interview.notes && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-sm text-white/60">
                          <span className="text-white/40">Notes:</span> {interview.notes}
                        </p>
                      </div>
                    )}
                  </GlassCard>
                ))
              ) : (
                <GlassCard className="p-12 text-center">
                  <Icon name="Calendar" className="w-12 h-12 text-white/20 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">No upcoming interviews</h3>
                  <p className="text-white/60 mb-6">Schedule interviews to see them here</p>
                  <button
                    onClick={() => setShowScheduleModal(true)}
                    className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all inline-flex items-center gap-2"
                  >
                    <Icon name="Plus" className="w-5 h-5" />
                    Schedule Interview
                  </button>
                </GlassCard>
              )}
            </div>
          )}

          {activeTab === 'past' && (
            <div className="space-y-4">
              {filteredPast.length > 0 ? (
                filteredPast.map((interview) => (
                  <GlassCard key={interview.id} className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className="flex items-center gap-4 flex-1">
                        <img
                          src={interview.candidate.avatar}
                          alt={interview.candidate.name}
                          className="w-14 h-14 rounded-xl object-cover opacity-80"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + interview.candidate.name.charAt(0);
                          }}
                        />
                        <div>
                          <h3 className="text-lg font-bold text-white">{interview.candidate.name}</h3>
                          <p className="text-white/60">{interview.job.title}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="px-2 py-0.5 bg-white/10 text-white/60 text-xs rounded-lg">
                              {interview.round}
                            </span>
                            <span className="px-2 py-0.5 bg-[#10B981]/20 text-[#10B981] text-xs rounded-lg">
                              Completed
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 lg:gap-8">
                        <div className="text-center">
                          <div className="text-lg font-bold text-white/70">{formatDate(interview.date)}</div>
                          <div className="text-sm text-white/50">{formatTime(interview.time)}</div>
                        </div>

                        {interview.feedback && (
                          <div className="flex items-center gap-2">
                            <div className="flex">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Icon
                                  key={star}
                                  name="Star"
                                  className={`w-4 h-4 ${star <= interview.feedback.rating ? 'text-[#F59E0B] fill-current' : 'text-white/20'}`}
                                />
                              ))}
                            </div>
                            <span className={`text-sm font-medium capitalize ${
                              interview.feedback.recommendation === 'strong_yes' ? 'text-[#10B981]' :
                              interview.feedback.recommendation === 'yes' ? 'text-[#0EA5E9]' :
                              interview.feedback.recommendation === 'maybe' ? 'text-[#F59E0B]' :
                              'text-[#EF4444]'
                            }`}>
                              {interview.feedback.recommendation.replace('_', ' ')}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <Link
                            to={`/dashboard/candidates/${interview.candidate.id}`}
                            className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                            title="View Candidate"
                          >
                            <Icon name="User" className="w-5 h-5" />
                          </Link>
                          <button
                            className="p-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                            title="View Feedback"
                          >
                            <Icon name="FileText" className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {interview.feedback?.comments && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <p className="text-sm text-white/60">
                          <span className="text-white/40">Feedback:</span> {interview.feedback.comments}
                        </p>
                      </div>
                    )}
                  </GlassCard>
                ))
              ) : (
                <GlassCard className="p-12 text-center">
                  <Icon name="History" className="w-12 h-12 text-white/20 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">No past interviews</h3>
                  <p className="text-white/60">Completed interviews will appear here</p>
                </GlassCard>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowScheduleModal(false)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <GlassCard className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Schedule Interview</h2>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Candidate *</label>
                    <select
                      value={scheduleForm.candidateId}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, candidateId: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">Select Candidate</option>
                      {candidates.map(candidate => (
                        <option key={candidate.id} value={candidate.id.toString()} className="bg-[#1a1a2e]">
                          {candidate.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Job Position *</label>
                    <select
                      value={scheduleForm.jobId}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, jobId: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">Select Job</option>
                      {jobs.map(job => (
                        <option key={job.id} value={job.id.toString()} className="bg-[#1a1a2e]">
                          {job.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Date *</label>
                    <input
                      type="date"
                      value={scheduleForm.date}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Time *</label>
                    <input
                      type="time"
                      value={scheduleForm.time}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Duration</label>
                    <select
                      value={scheduleForm.duration}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, duration: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="30" className="bg-[#1a1a2e]">30 minutes</option>
                      <option value="45" className="bg-[#1a1a2e]">45 minutes</option>
                      <option value="60" className="bg-[#1a1a2e]">60 minutes</option>
                      <option value="90" className="bg-[#1a1a2e]">90 minutes</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Interview Type</label>
                    <div className="flex gap-2">
                      {[{ value: 'video', label: 'Video', icon: 'Video' }, { value: 'phone', label: 'Phone', icon: 'Phone' }, { value: 'onsite', label: 'On-site', icon: 'Building2' }].map(type => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => setScheduleForm(prev => ({ ...prev, type: type.value }))}
                          className={`flex-1 p-3 rounded-xl border transition-all duration-300 flex flex-col items-center gap-1 ${
                            scheduleForm.type === type.value
                              ? 'bg-[#5E6AD2]/20 border-[#5E6AD2] text-white'
                              : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                          }`}
                        >
                          <Icon name={type.icon} className="w-5 h-5" />
                          <span className="text-xs">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Meeting Link</label>
                    <input
                      type="url"
                      value={scheduleForm.meetingLink}
                      onChange={(e) => setScheduleForm(prev => ({ ...prev, meetingLink: e.target.value }))}
                      placeholder="https://meet.google.com/..."
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-3">Interviewers</label>
                  <div className="grid grid-cols-2 gap-2">
                    {teamMembers.map(member => (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => toggleParticipant(member.id.toString())}
                        className={`p-3 rounded-xl border transition-all duration-300 flex items-center gap-3 ${
                          scheduleForm.participants.includes(member.id.toString())
                            ? 'bg-[#5E6AD2]/20 border-[#5E6AD2]'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-8 h-8 rounded-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + member.name.charAt(0);
                          }}
                        />
                        <div className="text-left">
                          <div className="text-sm font-medium text-white">{member.name}</div>
                          <div className="text-xs text-white/50">{member.role}</div>
                        </div>
                        {scheduleForm.participants.includes(member.id.toString()) && (
                          <Icon name="Check" className="w-4 h-4 text-[#10B981] ml-auto" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Notes</label>
                  <textarea
                    value={scheduleForm.notes}
                    onChange={(e) => setScheduleForm(prev => ({ ...prev, notes: e.target.value }))}
                    rows={3}
                    placeholder="Interview focus areas, preparation notes..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleScheduleInterview}
                  disabled={isSaving || !scheduleForm.candidateId || !scheduleForm.jobId || !scheduleForm.date || !scheduleForm.time}
                  className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Scheduling...
                    </>
                  ) : (
                    <>
                      <Icon name="Calendar" className="w-5 h-5" />
                      Schedule Interview
                    </>
                  )}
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

export default Interviews;