import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const DashboardJobs = () => {
  const [visibleSections, setVisibleSections] = useState({});
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('updated');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const sectionRefs = useRef({});

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    locationType: 'hybrid',
    employmentType: 'full-time',
    salaryMin: '',
    salaryMax: '',
    department: '',
    owner: ''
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
    // TODO: connect API endpoint GET /api/jobs
    const mockJobs = [
      {
        id: 1,
        title: 'Senior Frontend Engineer',
        description: 'We are looking for a Senior Frontend Engineer to join our team and help build amazing user experiences.',
        location: 'San Francisco, CA',
        locationType: 'hybrid',
        employmentType: 'full-time',
        salaryMin: 150000,
        salaryMax: 200000,
        department: 'Engineering',
        owner: 'Sarah Chen',
        status: 'active',
        candidates: 47,
        newCandidates: 5,
        avgMatchScore: 86,
        createdAt: '2024-01-15',
        updatedAt: '2024-01-20'
      },
      {
        id: 2,
        title: 'Product Manager',
        description: 'Seeking a Product Manager to lead product strategy and work with cross-functional teams.',
        location: 'New York, NY',
        locationType: 'remote',
        employmentType: 'full-time',
        salaryMin: 130000,
        salaryMax: 170000,
        department: 'Product',
        owner: 'Michael Johnson',
        status: 'active',
        candidates: 32,
        newCandidates: 3,
        avgMatchScore: 82,
        createdAt: '2024-01-10',
        updatedAt: '2024-01-18'
      },
      {
        id: 3,
        title: 'UX Designer',
        description: 'Join our design team to create beautiful and intuitive user experiences.',
        location: 'Austin, TX',
        locationType: 'onsite',
        employmentType: 'full-time',
        salaryMin: 100000,
        salaryMax: 140000,
        department: 'Design',
        owner: 'Emily Rodriguez',
        status: 'active',
        candidates: 28,
        newCandidates: 2,
        avgMatchScore: 79,
        createdAt: '2024-01-08',
        updatedAt: '2024-01-17'
      },
      {
        id: 4,
        title: 'DevOps Engineer',
        description: 'Looking for a DevOps Engineer to improve our infrastructure and deployment processes.',
        location: 'Seattle, WA',
        locationType: 'hybrid',
        employmentType: 'full-time',
        salaryMin: 140000,
        salaryMax: 180000,
        department: 'Engineering',
        owner: 'David Kim',
        status: 'active',
        candidates: 19,
        newCandidates: 4,
        avgMatchScore: 88,
        createdAt: '2024-01-12',
        updatedAt: '2024-01-19'
      },
      {
        id: 5,
        title: 'Data Scientist',
        description: 'We need a Data Scientist to help us make data-driven decisions.',
        location: 'Boston, MA',
        locationType: 'remote',
        employmentType: 'full-time',
        salaryMin: 135000,
        salaryMax: 175000,
        department: 'Data',
        owner: 'Priya Sharma',
        status: 'paused',
        candidates: 24,
        newCandidates: 0,
        avgMatchScore: 84,
        createdAt: '2024-01-05',
        updatedAt: '2024-01-14'
      },
      {
        id: 6,
        title: 'Marketing Manager',
        description: 'Seeking a Marketing Manager to lead our marketing initiatives.',
        location: 'Los Angeles, CA',
        locationType: 'hybrid',
        employmentType: 'full-time',
        salaryMin: 110000,
        salaryMax: 150000,
        department: 'Marketing',
        owner: 'Alex Thompson',
        status: 'draft',
        candidates: 0,
        newCandidates: 0,
        avgMatchScore: 0,
        createdAt: '2024-01-18',
        updatedAt: '2024-01-18'
      },
      {
        id: 7,
        title: 'Backend Engineer',
        description: 'Join our backend team to build scalable APIs and services.',
        location: 'Denver, CO',
        locationType: 'remote',
        employmentType: 'full-time',
        salaryMin: 130000,
        salaryMax: 170000,
        department: 'Engineering',
        owner: 'Sarah Chen',
        status: 'archived',
        candidates: 56,
        newCandidates: 0,
        avgMatchScore: 81,
        createdAt: '2023-12-01',
        updatedAt: '2024-01-05'
      }
    ];

    setTimeout(() => {
      setJobs(mockJobs);
      setIsLoading(false);
    }, 800);
  }, []);

  const filteredJobs = jobs
    .filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'updated') return new Date(b.updatedAt) - new Date(a.updatedAt);
      if (sortBy === 'candidates') return b.candidates - a.candidates;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });

  const stats = {
    total: jobs.length,
    active: jobs.filter(j => j.status === 'active').length,
    paused: jobs.filter(j => j.status === 'paused').length,
    draft: jobs.filter(j => j.status === 'draft').length,
    archived: jobs.filter(j => j.status === 'archived').length,
    totalCandidates: jobs.reduce((acc, j) => acc + j.candidates, 0)
  };

  const handleOpenModal = (job = null) => {
    if (job) {
      setEditingJob(job);
      setFormData({
        title: job.title,
        description: job.description,
        location: job.location,
        locationType: job.locationType,
        employmentType: job.employmentType,
        salaryMin: job.salaryMin.toString(),
        salaryMax: job.salaryMax.toString(),
        department: job.department,
        owner: job.owner
      });
    } else {
      setEditingJob(null);
      setFormData({
        title: '',
        description: '',
        location: '',
        locationType: 'hybrid',
        employmentType: 'full-time',
        salaryMin: '',
        salaryMax: '',
        department: '',
        owner: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingJob(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingJob) {
      // TODO: connect API endpoint PUT /api/jobs/:id
      setJobs(prev => prev.map(job => 
        job.id === editingJob.id 
          ? { 
              ...job, 
              ...formData, 
              salaryMin: parseInt(formData.salaryMin),
              salaryMax: parseInt(formData.salaryMax),
              updatedAt: new Date().toISOString().split('T')[0]
            } 
          : job
      ));
    } else {
      // TODO: connect API endpoint POST /api/jobs
      const newJob = {
        id: Date.now(),
        ...formData,
        salaryMin: parseInt(formData.salaryMin),
        salaryMax: parseInt(formData.salaryMax),
        status: 'draft',
        candidates: 0,
        newCandidates: 0,
        avgMatchScore: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setJobs(prev => [newJob, ...prev]);
    }
    
    handleCloseModal();
  };

  const handleStatusChange = (jobId, newStatus) => {
    // TODO: connect API endpoint PUT /api/jobs/:id
    setJobs(prev => prev.map(job => 
      job.id === jobId 
        ? { ...job, status: newStatus, updatedAt: new Date().toISOString().split('T')[0] } 
        : job
    ));
  };

  const handleDelete = (jobId) => {
    // TODO: connect API endpoint DELETE /api/jobs/:id
    setJobs(prev => prev.filter(job => job.id !== jobId));
    setShowDeleteConfirm(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30';
      case 'paused': return 'bg-[#F59E0B]/20 text-[#F59E0B] border-[#F59E0B]/30';
      case 'draft': return 'bg-[#5E6AD2]/20 text-[#5E6AD2] border-[#5E6AD2]/30';
      case 'archived': return 'bg-white/10 text-white/60 border-white/20';
      default: return 'bg-white/10 text-white/60 border-white/20';
    }
  };

  const formatSalary = (min, max) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const teamMembers = [
    'Sarah Chen',
    'Michael Johnson',
    'Emily Rodriguez',
    'David Kim',
    'Priya Sharma',
    'Alex Thompson'
  ];

  const departments = ['Engineering', 'Product', 'Design', 'Data', 'Marketing', 'Sales', 'Operations'];

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading jobs...</p>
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
                <span className="text-white">Jobs</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">Manage Jobs</h1>
              <p className="text-white/60 mt-1">Create, edit, and manage your job postings</p>
            </div>

            <button
              onClick={() => handleOpenModal()}
              className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 flex items-center gap-2"
            >
              <Icon name="Plus" className="w-5 h-5" />
              Create Job
            </button>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'Total Jobs', value: stats.total, icon: 'Briefcase', color: 'from-[#5E6AD2] to-[#7C3AED]' },
              { label: 'Active', value: stats.active, icon: 'CheckCircle', color: 'from-[#10B981] to-[#059669]' },
              { label: 'Paused', value: stats.paused, icon: 'PauseCircle', color: 'from-[#F59E0B] to-[#EF4444]' },
              { label: 'Drafts', value: stats.draft, icon: 'FileEdit', color: 'from-[#0EA5E9] to-[#06B6D4]' },
              { label: 'Archived', value: stats.archived, icon: 'Archive', color: 'from-[#6B7280] to-[#4B5563]' },
              { label: 'Total Candidates', value: stats.totalCandidates, icon: 'Users', color: 'from-[#EC4899] to-[#8B5CF6]' }
            ].map((stat, index) => (
              <GlassCard key={index} className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon name={stat.icon} className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-white/60">{stat.label}</div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <GlassCard className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                <input
                  type="text"
                  placeholder="Search jobs by title, department, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                />
              </div>

              <div className="flex gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer min-w-[140px]"
                >
                  <option value="all" className="bg-[#1a1a2e]">All Status</option>
                  <option value="active" className="bg-[#1a1a2e]">Active</option>
                  <option value="paused" className="bg-[#1a1a2e]">Paused</option>
                  <option value="draft" className="bg-[#1a1a2e]">Draft</option>
                  <option value="archived" className="bg-[#1a1a2e]">Archived</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer min-w-[160px]"
                >
                  <option value="updated" className="bg-[#1a1a2e]">Last Updated</option>
                  <option value="candidates" className="bg-[#1a1a2e]">Most Candidates</option>
                  <option value="title" className="bg-[#1a1a2e]">Title A-Z</option>
                </select>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* Jobs List */}
      <section
        id="jobs"
        ref={(el) => (sectionRefs.current.jobs = el)}
        className="py-6"
      >
        <div className="container mx-auto px-4 md:px-6">
          {filteredJobs.length > 0 ? (
            <div className="space-y-4">
              {filteredJobs.map((job, index) => (
                <div
                  key={job.id}
                  className={`transition-all duration-700 ${visibleSections.jobs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <GlassCard className="p-6 hover:scale-[1.01] transition-transform duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2]/20 to-[#0EA5E9]/20 border border-white/10 flex items-center justify-center flex-shrink-0">
                            <Icon name="Briefcase" className="w-6 h-6 text-[#5E6AD2]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 flex-wrap">
                              <Link
                                to={`/dashboard/jobs/${job.id}`}
                                className="text-lg font-bold text-white hover:text-[#5E6AD2] transition-colors"
                              >
                                {job.title}
                              </Link>
                              <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(job.status)}`}>
                                {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                              </span>
                              {job.newCandidates > 0 && (
                                <span className="px-2.5 py-1 bg-[#10B981]/20 text-[#10B981] text-xs rounded-lg font-medium">
                                  +{job.newCandidates} new
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-4 mt-2 text-sm text-white/60 flex-wrap">
                              <span className="flex items-center gap-1">
                                <Icon name="Building2" className="w-4 h-4" />
                                {job.department}
                              </span>
                              <span className="flex items-center gap-1">
                                <Icon name="MapPin" className="w-4 h-4" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Icon name="Clock" className="w-4 h-4" />
                                {job.locationType.charAt(0).toUpperCase() + job.locationType.slice(1)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Icon name="DollarSign" className="w-4 h-4" />
                                {formatSalary(job.salaryMin, job.salaryMax)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 lg:gap-8">
                        <div className="text-center">
                          <div className="text-xl font-bold text-white">{job.candidates}</div>
                          <div className="text-xs text-white/50">Candidates</div>
                        </div>
                        {job.avgMatchScore > 0 && (
                          <div className="text-center">
                            <div className="text-xl font-bold text-[#10B981]">{job.avgMatchScore}%</div>
                            <div className="text-xs text-white/50">Avg Match</div>
                          </div>
                        )}
                        <div className="text-center hidden md:block">
                          <div className="text-sm text-white/70">{formatDate(job.updatedAt)}</div>
                          <div className="text-xs text-white/50">Updated</div>
                        </div>

                        <div className="flex items-center gap-2">
                          <Link
                            to={`/dashboard/jobs/${job.id}/pipeline`}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                            title="View Pipeline"
                          >
                            <Icon name="Kanban" className="w-5 h-5 text-white/60 group-hover:text-[#5E6AD2]" />
                          </Link>
                          <button
                            onClick={() => handleOpenModal(job)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                            title="Edit Job"
                          >
                            <Icon name="Edit" className="w-5 h-5 text-white/60 group-hover:text-[#0EA5E9]" />
                          </button>
                          <div className="relative">
                            <button
                              onClick={() => setShowDeleteConfirm(showDeleteConfirm === job.id ? null : job.id)}
                              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                              title="More Actions"
                            >
                              <Icon name="MoreVertical" className="w-5 h-5 text-white/60 group-hover:text-white" />
                            </button>
                            {showDeleteConfirm === job.id && (
                              <div className="absolute right-0 top-full mt-2 w-48 z-50">
                                <GlassCard className="p-2">
                                  {job.status !== 'active' && (
                                    <button
                                      onClick={() => handleStatusChange(job.id, 'active')}
                                      className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2"
                                    >
                                      <Icon name="Play" className="w-4 h-4 text-[#10B981]" />
                                      Activate
                                    </button>
                                  )}
                                  {job.status === 'active' && (
                                    <button
                                      onClick={() => handleStatusChange(job.id, 'paused')}
                                      className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2"
                                    >
                                      <Icon name="Pause" className="w-4 h-4 text-[#F59E0B]" />
                                      Pause
                                    </button>
                                  )}
                                  {job.status !== 'archived' && (
                                    <button
                                      onClick={() => handleStatusChange(job.id, 'archived')}
                                      className="w-full px-3 py-2 text-left text-sm text-white/80 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-2"
                                    >
                                      <Icon name="Archive" className="w-4 h-4 text-white/60" />
                                      Archive
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleDelete(job.id)}
                                    className="w-full px-3 py-2 text-left text-sm text-[#EF4444] hover:bg-[#EF4444]/10 rounded-lg transition-colors flex items-center gap-2"
                                  >
                                    <Icon name="Trash2" className="w-4 h-4" />
                                    Delete
                                  </button>
                                </GlassCard>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          ) : (
            <GlassCard className="p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                <Icon name="Briefcase" className="w-8 h-8 text-white/50" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No jobs found</h3>
              <p className="text-white/60 mb-6">
                {searchQuery || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Create your first job posting to get started'}
              </p>
              {!searchQuery && statusFilter === 'all' && (
                <button
                  onClick={() => handleOpenModal()}
                  className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
                >
                  <Icon name="Plus" className="w-5 h-5" />
                  Create Job
                </button>
              )}
            </GlassCard>
          )}
        </div>
      </section>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleCloseModal} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <GlassCard className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  {editingJob ? 'Edit Job' : 'Create New Job'}
                </h2>
                <button
                  onClick={handleCloseModal}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm text-white/70 mb-2">Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                    placeholder="e.g., Senior Frontend Engineer"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Description *</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    placeholder="Describe the role, responsibilities, and ideal candidate..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Location *</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g., San Francisco, CA"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">Location Type</label>
                    <select
                      name="locationType"
                      value={formData.locationType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="onsite" className="bg-[#1a1a2e]">On-site</option>
                      <option value="hybrid" className="bg-[#1a1a2e]">Hybrid</option>
                      <option value="remote" className="bg-[#1a1a2e]">Remote</option>
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Employment Type</label>
                    <select
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="full-time" className="bg-[#1a1a2e]">Full-time</option>
                      <option value="part-time" className="bg-[#1a1a2e]">Part-time</option>
                      <option value="contract" className="bg-[#1a1a2e]">Contract</option>
                      <option value="internship" className="bg-[#1a1a2e]">Internship</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">Department *</label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">Select Department</option>
                      {departments.map(dept => (
                        <option key={dept} value={dept} className="bg-[#1a1a2e]">{dept}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Minimum Salary ($) *</label>
                    <input
                      type="number"
                      name="salaryMin"
                      value={formData.salaryMin}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g., 100000"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">Maximum Salary ($) *</label>
                    <input
                      type="number"
                      name="salaryMax"
                      value={formData.salaryMax}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g., 150000"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Hiring Manager *</label>
                  <select
                    name="owner"
                    value={formData.owner}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-[#1a1a2e]">Select Hiring Manager</option>
                    {teamMembers.map(member => (
                      <option key={member} value={member} className="bg-[#1a1a2e]">{member}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all"
                  >
                    {editingJob ? 'Save Changes' : 'Create Job'}
                  </button>
                </div>
              </form>
            </GlassCard>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default DashboardJobs;