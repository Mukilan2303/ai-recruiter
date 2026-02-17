import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const JobListings = () => {
  const navigate = useNavigate();
  const [visibleSections, setVisibleSections] = useState({});
  const [isLoggedIn] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    role: '',
    location: '',
    employmentType: '',
    salaryMin: '',
    salaryMax: '',
    remote: false
  });
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('match');
  const [savedJobs, setSavedJobs] = useState([]);
  const sectionRefs = useRef({});
  const jobsPerPage = 9;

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

  const mockJobs = [
    {
      id: 1,
      title: 'Senior Frontend Engineer',
      company: 'TechCorp',
      companyLogo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop&auto=format',
      location: 'San Francisco, CA',
      employmentType: 'Full-time',
      salary: { min: 150000, max: 200000 },
      remote: true,
      requirements: ['React', 'TypeScript', '5+ years'],
      matchPercentage: 94,
      postedDate: '2 days ago',
      description: 'Join our team to build cutting-edge web applications.',
      applicants: 47
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'InnovateLab',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&auto=format',
      location: 'New York, NY',
      employmentType: 'Full-time',
      salary: { min: 130000, max: 170000 },
      remote: false,
      requirements: ['Node.js', 'React', 'PostgreSQL'],
      matchPercentage: 89,
      postedDate: '1 week ago',
      description: 'Build scalable backend systems and modern frontends.',
      applicants: 82
    },
    {
      id: 3,
      title: 'Product Designer',
      company: 'DesignStudio',
      companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop&auto=format',
      location: 'Austin, TX',
      employmentType: 'Full-time',
      salary: { min: 120000, max: 160000 },
      remote: true,
      requirements: ['Figma', 'User Research', '3+ years'],
      matchPercentage: 86,
      postedDate: '3 days ago',
      description: 'Shape the future of our product experience.',
      applicants: 34
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      company: 'CloudFirst',
      companyLogo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&auto=format',
      location: 'Seattle, WA',
      employmentType: 'Full-time',
      salary: { min: 140000, max: 180000 },
      remote: true,
      requirements: ['AWS', 'Kubernetes', 'CI/CD'],
      matchPercentage: 82,
      postedDate: '5 days ago',
      description: 'Automate and scale our cloud infrastructure.',
      applicants: 29
    },
    {
      id: 5,
      title: 'Data Scientist',
      company: 'DataDriven',
      companyLogo: 'https://images.unsplash.com/photo-1568952433726-3896e3881c65?w=100&h=100&fit=crop&auto=format',
      location: 'Boston, MA',
      employmentType: 'Full-time',
      salary: { min: 135000, max: 175000 },
      remote: false,
      requirements: ['Python', 'ML', 'Statistics'],
      matchPercentage: 78,
      postedDate: '1 day ago',
      description: 'Turn data into actionable business insights.',
      applicants: 56
    },
    {
      id: 6,
      title: 'Mobile Developer',
      company: 'AppWorks',
      companyLogo: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=100&h=100&fit=crop&auto=format',
      location: 'Los Angeles, CA',
      employmentType: 'Full-time',
      salary: { min: 125000, max: 165000 },
      remote: true,
      requirements: ['React Native', 'iOS', 'Android'],
      matchPercentage: 91,
      postedDate: '4 days ago',
      description: 'Build beautiful mobile experiences for millions.',
      applicants: 41
    },
    {
      id: 7,
      title: 'Backend Engineer',
      company: 'ScaleUp',
      companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&auto=format',
      location: 'Denver, CO',
      employmentType: 'Full-time',
      salary: { min: 130000, max: 170000 },
      remote: true,
      requirements: ['Go', 'Microservices', 'gRPC'],
      matchPercentage: 85,
      postedDate: '6 days ago',
      description: 'Design and build high-performance systems.',
      applicants: 38
    },
    {
      id: 8,
      title: 'UX Researcher',
      company: 'UserFirst',
      companyLogo: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=100&h=100&fit=crop&auto=format',
      location: 'Chicago, IL',
      employmentType: 'Full-time',
      salary: { min: 100000, max: 140000 },
      remote: false,
      requirements: ['User Testing', 'Qualitative', 'Analytics'],
      matchPercentage: 73,
      postedDate: '1 week ago',
      description: 'Uncover user needs through research.',
      applicants: 23
    },
    {
      id: 9,
      title: 'Engineering Manager',
      company: 'TechLeaders',
      companyLogo: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=100&h=100&fit=crop&auto=format',
      location: 'Remote',
      employmentType: 'Full-time',
      salary: { min: 180000, max: 240000 },
      remote: true,
      requirements: ['Leadership', 'Agile', '8+ years'],
      matchPercentage: 88,
      postedDate: '2 days ago',
      description: 'Lead and grow a world-class engineering team.',
      applicants: 67
    },
    {
      id: 10,
      title: 'Security Engineer',
      company: 'SecureNet',
      companyLogo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=100&h=100&fit=crop&auto=format',
      location: 'Washington, DC',
      employmentType: 'Full-time',
      salary: { min: 145000, max: 190000 },
      remote: false,
      requirements: ['Security', 'Penetration Testing', 'Compliance'],
      matchPercentage: 76,
      postedDate: '3 days ago',
      description: 'Protect our systems from cyber threats.',
      applicants: 19
    },
    {
      id: 11,
      title: 'AI/ML Engineer',
      company: 'FutureTech',
      companyLogo: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=100&h=100&fit=crop&auto=format',
      location: 'Palo Alto, CA',
      employmentType: 'Full-time',
      salary: { min: 160000, max: 220000 },
      remote: true,
      requirements: ['TensorFlow', 'PyTorch', 'NLP'],
      matchPercentage: 92,
      postedDate: '1 day ago',
      description: 'Build the next generation of AI systems.',
      applicants: 94
    },
    {
      id: 12,
      title: 'Technical Writer',
      company: 'DocuTech',
      companyLogo: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=100&h=100&fit=crop&auto=format',
      location: 'Portland, OR',
      employmentType: 'Contract',
      salary: { min: 80000, max: 110000 },
      remote: true,
      requirements: ['Documentation', 'API Docs', 'Markdown'],
      matchPercentage: 69,
      postedDate: '1 week ago',
      description: 'Create clear and comprehensive documentation.',
      applicants: 15
    }
  ];

  const roleOptions = ['Engineering', 'Design', 'Product', 'Data', 'DevOps', 'Security', 'Management'];
  const locationOptions = ['San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Remote', 'Boston, MA', 'Los Angeles, CA'];
  const employmentOptions = ['Full-time', 'Part-time', 'Contract', 'Internship'];

  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = !filters.search || 
      job.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      job.company.toLowerCase().includes(filters.search.toLowerCase());
    const matchesLocation = !filters.location || job.location.includes(filters.location);
    const matchesType = !filters.employmentType || job.employmentType === filters.employmentType;
    const matchesSalaryMin = !filters.salaryMin || job.salary.min >= parseInt(filters.salaryMin);
    const matchesSalaryMax = !filters.salaryMax || job.salary.max <= parseInt(filters.salaryMax);
    const matchesRemote = !filters.remote || job.remote;
    
    return matchesSearch && matchesLocation && matchesType && matchesSalaryMin && matchesSalaryMax && matchesRemote;
  });

  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortBy === 'match') return b.matchPercentage - a.matchPercentage;
    if (sortBy === 'salary') return b.salary.max - a.salary.max;
    if (sortBy === 'recent') return a.postedDate.localeCompare(b.postedDate);
    return 0;
  });

  const totalPages = Math.ceil(sortedJobs.length / jobsPerPage);
  const paginatedJobs = sortedJobs.slice((currentPage - 1) * jobsPerPage, currentPage * jobsPerPage);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      role: '',
      location: '',
      employmentType: '',
      salaryMin: '',
      salaryMax: '',
      remote: false
    });
    setCurrentPage(1);
  };

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const formatSalary = (min, max) => {
    return `$${(min / 1000).toFixed(0)}k - $${(max / 1000).toFixed(0)}k`;
  };

  const getMatchColor = (percentage) => {
    if (percentage >= 90) return 'text-[#10B981]';
    if (percentage >= 80) return 'text-[#0EA5E9]';
    if (percentage >= 70) return 'text-[#F59E0B]';
    return 'text-white/60';
  };

  const getMatchBg = (percentage) => {
    if (percentage >= 90) return 'bg-[#10B981]/20 border-[#10B981]/30';
    if (percentage >= 80) return 'bg-[#0EA5E9]/20 border-[#0EA5E9]/30';
    if (percentage >= 70) return 'bg-[#F59E0B]/20 border-[#F59E0B]/30';
    return 'bg-white/10 border-white/20';
  };

  // TODO: connect API endpoint
  // useEffect(() => {
  //   fetch('/api/jobs')
  //     .then(res => res.json())
  //     .then(data => setJobs(data));
  // }, [filters]);

  return (
    <div className="min-h-screen text-white font-sans">
      <AnimatedBackground />
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-8 md:pt-36 md:pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Find Your{' '}
              <span className="bg-gradient-to-r from-[#5E6AD2] via-[#0EA5E9] to-[#10B981] bg-clip-text text-transparent">
                Perfect Role
              </span>
            </h1>
            <p className="text-lg text-white/70 mb-8">
              {sortedJobs.length} opportunities matched to your skills and preferences
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <GlassCard className="p-2">
                <div className="flex items-center gap-2">
                  <div className="flex-1 relative">
                    <Icon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                    <input
                      type="text"
                      placeholder="Search jobs, companies, or keywords..."
                      value={filters.search}
                      onChange={(e) => handleFilterChange('search', e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className={`p-3 rounded-xl transition-all duration-300 ${showFilters ? 'bg-[#5E6AD2] text-white' : 'bg-white/10 text-white/70 hover:bg-white/20'}`}
                  >
                    <Icon name="SlidersHorizontal" className="w-5 h-5" />
                  </button>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section
        id="filters"
        ref={(el) => (sectionRefs.current.filters = el)}
        className="pb-8"
      >
        <div className="container mx-auto px-4 md:px-6">
          {showFilters && (
            <div
              className={`transition-all duration-500 ${visibleSections.filters ? 'opacity-100 translate-y-0' : 'opacity-100'}`}
            >
              <GlassCard className="p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white">Filters</h3>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors"
                  >
                    Clear all
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">Location</label>
                    <select
                      value={filters.location}
                      onChange={(e) => handleFilterChange('location', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">All Locations</option>
                      {locationOptions.map(loc => (
                        <option key={loc} value={loc} className="bg-[#1a1a2e]">{loc}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Employment Type</label>
                    <select
                      value={filters.employmentType}
                      onChange={(e) => handleFilterChange('employmentType', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">All Types</option>
                      {employmentOptions.map(type => (
                        <option key={type} value={type} className="bg-[#1a1a2e]">{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Min Salary</label>
                    <select
                      value={filters.salaryMin}
                      onChange={(e) => handleFilterChange('salaryMin', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">No minimum</option>
                      <option value="80000" className="bg-[#1a1a2e]">$80k+</option>
                      <option value="100000" className="bg-[#1a1a2e]">$100k+</option>
                      <option value="120000" className="bg-[#1a1a2e]">$120k+</option>
                      <option value="150000" className="bg-[#1a1a2e]">$150k+</option>
                      <option value="180000" className="bg-[#1a1a2e]">$180k+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">Max Salary</label>
                    <select
                      value={filters.salaryMax}
                      onChange={(e) => handleFilterChange('salaryMax', e.target.value)}
                      className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                    >
                      <option value="" className="bg-[#1a1a2e]">No maximum</option>
                      <option value="150000" className="bg-[#1a1a2e]">Up to $150k</option>
                      <option value="200000" className="bg-[#1a1a2e]">Up to $200k</option>
                      <option value="250000" className="bg-[#1a1a2e]">Up to $250k</option>
                      <option value="300000" className="bg-[#1a1a2e]">Up to $300k</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.remote}
                      onChange={(e) => handleFilterChange('remote', e.target.checked)}
                      className="w-4 h-4 rounded border-white/20 bg-white/5 text-[#5E6AD2] focus:ring-[#5E6AD2] focus:ring-offset-0"
                    />
                    <span className="text-sm text-white/80">Remote only</span>
                  </label>
                </div>
              </GlassCard>
            </div>
          )}

          {/* Sort & Results Count */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <p className="text-white/60">
              Showing <span className="text-white font-medium">{paginatedJobs.length}</span> of{' '}
              <span className="text-white font-medium">{sortedJobs.length}</span> jobs
            </p>
            <div className="flex items-center gap-3">
              <span className="text-sm text-white/60">Sort by:</span>
              <div className="flex gap-2">
                {[
                  { value: 'match', label: 'Best Match', icon: 'Sparkles' },
                  { value: 'recent', label: 'Most Recent', icon: 'Clock' },
                  { value: 'salary', label: 'Highest Salary', icon: 'DollarSign' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-300 ${sortBy === option.value
                      ? 'bg-[#5E6AD2] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    <Icon name={option.icon} className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Grid */}
      <section
        id="jobs"
        ref={(el) => (sectionRefs.current.jobs = el)}
        className="pb-16"
      >
        <div className="container mx-auto px-4 md:px-6">
          {paginatedJobs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedJobs.map((job, index) => (
                <div
                  key={job.id}
                  className={`transition-all duration-700 ${visibleSections.jobs ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <GlassCard className="p-6 h-full flex flex-col group hover:scale-[1.02] transition-transform duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={job.companyLogo}
                          alt={job.company}
                          className="w-12 h-12 rounded-xl object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + job.company.charAt(0);
                          }}
                        />
                        <div>
                          <h3 className="font-bold text-white group-hover:text-[#5E6AD2] transition-colors">{job.title}</h3>
                          <p className="text-sm text-white/60">{job.company}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => toggleSaveJob(job.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        <Icon
                          name={savedJobs.includes(job.id) ? 'BookmarkCheck' : 'Bookmark'}
                          className={`w-4 h-4 ${savedJobs.includes(job.id) ? 'text-[#5E6AD2]' : 'text-white/50'}`}
                        />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 text-xs text-white/70">
                        <Icon name="MapPin" className="w-3 h-3" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/5 text-xs text-white/70">
                        <Icon name="Briefcase" className="w-3 h-3" />
                        {job.employmentType}
                      </span>
                      {job.remote && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#10B981]/20 text-xs text-[#10B981]">
                          <Icon name="Wifi" className="w-3 h-3" />
                          Remote
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-white/60 mb-4 line-clamp-2 flex-grow">{job.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.requirements.map((req, idx) => (
                        <span key={idx} className="px-2 py-1 rounded-lg bg-[#5E6AD2]/10 border border-[#5E6AD2]/20 text-xs text-[#5E6AD2]">
                          {req}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div>
                        <div className="text-sm font-semibold text-white">{formatSalary(job.salary.min, job.salary.max)}</div>
                        <div className="text-xs text-white/50">{job.postedDate}</div>
                      </div>
                      
                      {isLoggedIn && (
                        <div className={`px-3 py-1.5 rounded-xl border ${getMatchBg(job.matchPercentage)}`}>
                          <span className={`text-sm font-bold ${getMatchColor(job.matchPercentage)}`}>
                            {job.matchPercentage}% Match
                          </span>
                        </div>
                      )}
                    </div>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="mt-4 w-full py-2.5 bg-white/5 hover:bg-[#5E6AD2] border border-white/10 hover:border-[#5E6AD2] rounded-xl text-center text-sm font-medium text-white transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                    >
                      View Details
                      <Icon name="ArrowRight" className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </GlassCard>
                </div>
              ))}
            </div>
          ) : (
            <GlassCard className="p-12 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                <Icon name="Search" className="w-8 h-8 text-white/50" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No jobs found</h3>
              <p className="text-white/60 mb-6">Try adjusting your filters to see more results</p>
              <button
                onClick={clearFilters}
                className="px-6 py-2.5 bg-[#5E6AD2] hover:bg-[#5E6AD2]/80 rounded-xl text-white font-medium transition-colors"
              >
                Clear all filters
              </button>
            </GlassCard>
          )}
        </div>
      </section>

      {/* Pagination */}
      {totalPages > 1 && (
        <section className="pb-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Icon name="ChevronLeft" className="w-5 h-5 text-white" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-xl font-medium transition-all duration-300 ${currentPage === page
                    ? 'bg-[#5E6AD2] text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Icon name="ChevronRight" className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <GlassCard className="p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#5E6AD2]/20 via-transparent to-[#10B981]/20" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Don't See Your{' '}
                <span className="bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] bg-clip-text text-transparent">
                  Dream Job?
                </span>
              </h2>
              <p className="text-white/60 mb-6 max-w-xl mx-auto">
                Complete your AI screening and we'll match you with opportunities as soon as they're posted.
              </p>
              <Link
                to="/screening"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 hover:scale-105"
              >
                <Icon name="Sparkles" className="w-5 h-5" />
                Get AI Matched
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default JobListings;