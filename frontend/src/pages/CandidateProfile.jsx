import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const CandidateProfile = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [showSkillModal, setShowSkillModal] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const fileInputRef = useRef(null);

  const [profile, setProfile] = useState({
    id: '1',
    firstName: 'Alex',
    lastName: 'Thompson',
    email: 'alex.thompson@email.com',
    phone: '+1 (555) 123-4567',
    headline: 'Senior Frontend Engineer | React & TypeScript Specialist',
    summary: 'Passionate frontend engineer with 7+ years of experience building scalable web applications. I specialize in React, TypeScript, and modern frontend architectures. I love creating beautiful, performant user experiences and mentoring junior developers.',
    location: 'San Francisco, CA',
    openToWork: true,
    preferredWorkStyle: 'hybrid',
    expectedSalary: { min: 150000, max: 200000 },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format',
    linkedIn: 'https://linkedin.com/in/alexthompson',
    github: 'https://github.com/alexthompson',
    portfolio: 'https://alexthompson.dev',
    skills: [
      { name: 'React', level: 'expert', yearsOfExperience: 6 },
      { name: 'TypeScript', level: 'expert', yearsOfExperience: 5 },
      { name: 'JavaScript', level: 'expert', yearsOfExperience: 7 },
      { name: 'Node.js', level: 'advanced', yearsOfExperience: 4 },
      { name: 'Next.js', level: 'advanced', yearsOfExperience: 3 },
      { name: 'GraphQL', level: 'intermediate', yearsOfExperience: 2 },
      { name: 'Tailwind CSS', level: 'expert', yearsOfExperience: 3 },
      { name: 'Testing (Jest/RTL)', level: 'advanced', yearsOfExperience: 4 }
    ],
    experience: [
      {
        id: 1,
        title: 'Senior Frontend Engineer',
        company: 'TechStartup Inc.',
        location: 'San Francisco, CA',
        startDate: '2021-03',
        endDate: null,
        current: true,
        description: 'Lead frontend development for the core product. Architected and implemented a new design system that improved developer productivity by 40%.'
      },
      {
        id: 2,
        title: 'Frontend Engineer',
        company: 'Digital Agency Co.',
        location: 'New York, NY',
        startDate: '2018-06',
        endDate: '2021-02',
        current: false,
        description: 'Built responsive web applications for Fortune 500 clients using React and Vue.js. Mentored 3 junior developers.'
      },
      {
        id: 3,
        title: 'Junior Developer',
        company: 'WebDev Studio',
        location: 'Boston, MA',
        startDate: '2016-01',
        endDate: '2018-05',
        current: false,
        description: 'Developed and maintained client websites. Learned modern JavaScript frameworks and best practices.'
      }
    ],
    education: [
      {
        id: 1,
        degree: 'Bachelor of Science in Computer Science',
        school: 'MIT',
        year: '2015'
      }
    ],
    resume: {
      fileName: 'Alex_Thompson_Resume_2024.pdf',
      uploadedAt: '2024-01-15',
      url: '#'
    },
    visibility: {
      profilePublic: true,
      showEmail: false,
      showPhone: false,
      showSalary: false,
      allowRecruiterContact: true
    }
  });

  const [screenings, setScreenings] = useState([]);

  const [editForm, setEditForm] = useState({ ...profile });

  useEffect(() => {
    // TODO: connect API endpoint GET /api/candidates/:id
    // TODO: connect API endpoint GET /api/candidates/:id/screenings
    const loadData = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockScreenings = [
        {
          id: 1,
          jobTitle: 'Senior Frontend Engineer',
          company: 'TechCorp',
          companyLogo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop&auto=format',
          completedAt: '2024-01-18',
          score: 94,
          status: 'completed',
          reusable: true
        },
        {
          id: 2,
          jobTitle: 'Frontend Developer',
          company: 'InnovateLab',
          companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&auto=format',
          completedAt: '2024-01-10',
          score: 89,
          status: 'completed',
          reusable: true
        },
        {
          id: 3,
          jobTitle: 'React Engineer',
          company: 'ScaleUp',
          companyLogo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=100&h=100&fit=crop&auto=format',
          completedAt: '2023-12-20',
          score: 91,
          status: 'completed',
          reusable: true
        }
      ];

      setScreenings(mockScreenings);
      setIsLoading(false);
    };

    loadData();
  }, []);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    // TODO: connect API endpoint PUT /api/candidates/:id
    await new Promise(resolve => setTimeout(resolve, 1000));
    setProfile({ ...editForm });
    setIsEditing(false);
    setIsSaving(false);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // TODO: connect API endpoint POST /api/uploads/resume
      setProfile(prev => ({
        ...prev,
        resume: {
          fileName: file.name,
          uploadedAt: new Date().toISOString().split('T')[0],
          url: '#'
        }
      }));
    }
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      const skill = {
        name: newSkill.trim(),
        level: 'intermediate',
        yearsOfExperience: 1
      };
      setEditForm(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
      setNewSkill('');
      setShowSkillModal(false);
    }
  };

  const handleRemoveSkill = (skillName) => {
    setEditForm(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name !== skillName)
    }));
  };

  const handleVisibilityChange = (key, value) => {
    setProfile(prev => ({
      ...prev,
      visibility: {
        ...prev.visibility,
        [key]: value
      }
    }));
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

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading your profile...</p>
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

      {/* Profile Header */}
      <section className="relative pt-28 pb-6 md:pt-32 md:pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <GlassCard className="p-6 md:p-8">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-shrink-0">
                <div className="relative">
                  <img
                    src={profile.avatar}
                    alt={`${profile.firstName} ${profile.lastName}`}
                    className="w-24 h-24 md:w-32 md:h-32 rounded-2xl object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/200x200/5E6AD2/ffffff?text=' + profile.firstName.charAt(0);
                    }}
                  />
                  {profile.openToWork && (
                    <div className="absolute -bottom-2 -right-2 px-2 py-1 bg-[#10B981] rounded-lg text-xs font-medium">
                      Open to Work
                    </div>
                  )}
                </div>
              </div>

              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                      {profile.firstName} {profile.lastName}
                    </h1>
                    <p className="text-white/70 mt-1">{profile.headline}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-white/60">
                      <span className="flex items-center gap-1">
                        <Icon name="MapPin" className="w-4 h-4" />
                        {profile.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Icon name="Mail" className="w-4 h-4" />
                        {profile.email}
                      </span>
                    </div>
                    <div className="flex gap-3 mt-4">
                      {profile.linkedIn && (
                        <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                          <Icon name="Linkedin" className="w-5 h-5 text-white/70" />
                        </a>
                      )}
                      {profile.github && (
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                          <Icon name="Github" className="w-5 h-5 text-white/70" />
                        </a>
                      )}
                      {profile.portfolio && (
                        <a href={profile.portfolio} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                          <Icon name="Globe" className="w-5 h-5 text-white/70" />
                        </a>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setEditForm({ ...profile });
                      setIsEditing(true);
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-medium rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 flex items-center gap-2"
                  >
                    <Icon name="Edit" className="w-4 h-4" />
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 mt-6 pt-6 border-t border-white/10 overflow-x-auto">
              {[
                { key: 'profile', label: 'Profile', icon: 'User' },
                { key: 'screenings', label: 'Screenings', icon: 'ClipboardCheck' },
                { key: 'privacy', label: 'Privacy', icon: 'Shield' }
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

      {/* Content Sections */}
      <section className="py-6">
        <div className="container mx-auto px-4 md:px-6">
          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Summary */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="FileText" className="w-5 h-5 text-[#5E6AD2]" />
                    About
                  </h2>
                  <p className="text-white/70 leading-relaxed">{profile.summary}</p>
                </GlassCard>

                {/* Skills */}
                <GlassCard className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      <Icon name="Code" className="w-5 h-5 text-[#0EA5E9]" />
                      Skills
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-xl text-sm font-medium ${getSkillLevelColor(skill.level)}`}
                      >
                        {skill.name}
                        <span className="ml-1 opacity-70">• {skill.yearsOfExperience}y</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-4 pt-4 border-t border-white/10 text-xs text-white/50">
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded bg-[#10B981]"></span> Expert
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded bg-[#0EA5E9]"></span> Advanced
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded bg-[#F59E0B]"></span> Intermediate
                    </span>
                  </div>
                </GlassCard>

                {/* Experience */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                    <Icon name="Briefcase" className="w-5 h-5 text-[#10B981]" />
                    Experience
                  </h2>
                  <div className="space-y-6">
                    {profile.experience.map((exp, index) => (
                      <div key={exp.id} className={`relative pl-6 ${index !== profile.experience.length - 1 ? 'pb-6 border-l-2 border-white/10' : ''}`}>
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
                  {profile.education.map((edu) => (
                    <div key={edu.id} className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-white">{edu.degree}</h3>
                        <p className="text-white/70">{edu.school}</p>
                      </div>
                      <span className="text-sm text-white/60">{edu.year}</span>
                    </div>
                  ))}
                </GlassCard>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Resume */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="FileText" className="w-5 h-5 text-[#5E6AD2]" />
                    Resume
                  </h2>
                  {profile.resume ? (
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-[#EF4444]/20 flex items-center justify-center">
                          <Icon name="FileText" className="w-5 h-5 text-[#EF4444]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white truncate">{profile.resume.fileName}</p>
                          <p className="text-xs text-white/50">Uploaded {profile.resume.uploadedAt}</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <button className="flex-1 py-2 bg-white/10 rounded-lg text-sm text-white hover:bg-white/20 transition-colors flex items-center justify-center gap-1">
                          <Icon name="Download" className="w-4 h-4" />
                          Download
                        </button>
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="flex-1 py-2 bg-[#5E6AD2]/20 rounded-lg text-sm text-[#5E6AD2] hover:bg-[#5E6AD2]/30 transition-colors flex items-center justify-center gap-1"
                        >
                          <Icon name="Upload" className="w-4 h-4" />
                          Replace
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full p-6 border-2 border-dashed border-white/20 rounded-xl text-center hover:border-[#5E6AD2] hover:bg-[#5E6AD2]/5 transition-all duration-300"
                    >
                      <Icon name="Upload" className="w-8 h-8 text-white/40 mx-auto mb-2" />
                      <p className="text-white/70">Upload your resume</p>
                      <p className="text-xs text-white/50 mt-1">PDF, DOC, or DOCX</p>
                    </button>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </GlassCard>

                {/* Job Preferences */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="Target" className="w-5 h-5 text-[#10B981]" />
                    Job Preferences
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-white/60">Work Style</label>
                      <p className="font-medium text-white capitalize">{profile.preferredWorkStyle}</p>
                    </div>
                    <div>
                      <label className="text-sm text-white/60">Expected Salary</label>
                      <p className="font-medium text-white">
                        ${(profile.expectedSalary.min / 1000).toFixed(0)}k - ${(profile.expectedSalary.max / 1000).toFixed(0)}k
                      </p>
                    </div>
                    <div>
                      <label className="text-sm text-white/60">Status</label>
                      <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm font-medium ${
                        profile.openToWork ? 'bg-[#10B981]/20 text-[#10B981]' : 'bg-white/10 text-white/60'
                      }`}>
                        <span className={`w-2 h-2 rounded-full ${profile.openToWork ? 'bg-[#10B981]' : 'bg-white/40'}`}></span>
                        {profile.openToWork ? 'Open to Work' : 'Not Looking'}
                      </div>
                    </div>
                  </div>
                </GlassCard>

                {/* Profile Strength */}
                <GlassCard className="p-6">
                  <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Icon name="BarChart3" className="w-5 h-5 text-[#F59E0B]" />
                    Profile Strength
                  </h2>
                  <div className="relative pt-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/60">Completeness</span>
                      <span className="text-sm font-bold text-[#10B981]">85%</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#10B981] rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#10B981]">
                      <Icon name="Check" className="w-4 h-4" />
                      <span>Profile photo added</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#10B981]">
                      <Icon name="Check" className="w-4 h-4" />
                      <span>Resume uploaded</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/50">
                      <Icon name="Circle" className="w-4 h-4" />
                      <span>Add more skills</span>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {/* Screenings Tab */}
          {activeTab === 'screenings' && (
            <div className="space-y-6">
              <GlassCard className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white flex items-center gap-2">
                    <Icon name="ClipboardCheck" className="w-6 h-6 text-[#5E6AD2]" />
                    Screening History
                  </h2>
                  <span className="text-sm text-white/60">{screenings.length} completed</span>
                </div>

                {screenings.length > 0 ? (
                  <div className="space-y-4">
                    {screenings.map((screening) => (
                      <div key={screening.id} className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-4">
                          <img
                            src={screening.companyLogo}
                            alt={screening.company}
                            className="w-12 h-12 rounded-xl object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + screening.company.charAt(0);
                            }}
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-white">{screening.jobTitle}</h3>
                            <p className="text-sm text-white/60">{screening.company}</p>
                            <p className="text-xs text-white/40 mt-1">Completed {screening.completedAt}</p>
                          </div>
                          <div className="text-right">
                            <div className={`text-2xl font-bold ${
                              screening.score >= 90 ? 'text-[#10B981]' :
                              screening.score >= 80 ? 'text-[#0EA5E9]' :
                              'text-[#F59E0B]'
                            }`}>
                              {screening.score}%
                            </div>
                            <div className="text-xs text-white/50">Match Score</div>
                          </div>
                          <div className="flex flex-col gap-2">
                            {screening.reusable && (
                              <span className="px-2 py-1 bg-[#10B981]/20 text-[#10B981] text-xs rounded-lg">
                                Reusable
                              </span>
                            )}
                            <Link
                              to={`/screenings/${screening.id}`}
                              className="text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors flex items-center gap-1"
                            >
                              View
                              <Icon name="ExternalLink" className="w-3 h-3" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Icon name="ClipboardCheck" className="w-12 h-12 text-white/20 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-white mb-2">No screenings yet</h3>
                    <p className="text-white/60 mb-6">Complete AI screenings to showcase your skills</p>
                    <Link
                      to="/jobs"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300"
                    >
                      <Icon name="Search" className="w-5 h-5" />
                      Browse Jobs
                    </Link>
                  </div>
                )}
              </GlassCard>

              <GlassCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/20 flex items-center justify-center flex-shrink-0">
                    <Icon name="Sparkles" className="w-6 h-6 text-[#F59E0B]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Reusable Screenings</h3>
                    <p className="text-sm text-white/60">
                      Your completed screenings can be reused for similar job applications, saving you time. 
                      Employers can see your verified skills without requiring you to repeat the assessment.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="max-w-2xl space-y-6">
              <GlassCard className="p-6">
                <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Icon name="Shield" className="w-6 h-6 text-[#5E6AD2]" />
                  Privacy Controls
                </h2>

                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h3 className="font-medium text-white">Public Profile</h3>
                      <p className="text-sm text-white/60">Allow your profile to be discovered by employers</p>
                    </div>
                    <button
                      onClick={() => handleVisibilityChange('profilePublic', !profile.visibility.profilePublic)}
                      className={`w-12 h-6 rounded-full transition-colors duration-300 ${profile.visibility.profilePublic ? 'bg-[#10B981]' : 'bg-white/20'}`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${profile.visibility.profilePublic ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h3 className="font-medium text-white">Show Email</h3>
                      <p className="text-sm text-white/60">Display your email address on your profile</p>
                    </div>
                    <button
                      onClick={() => handleVisibilityChange('showEmail', !profile.visibility.showEmail)}
                      className={`w-12 h-6 rounded-full transition-colors duration-300 ${profile.visibility.showEmail ? 'bg-[#10B981]' : 'bg-white/20'}`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${profile.visibility.showEmail ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h3 className="font-medium text-white">Show Phone</h3>
                      <p className="text-sm text-white/60">Display your phone number on your profile</p>
                    </div>
                    <button
                      onClick={() => handleVisibilityChange('showPhone', !profile.visibility.showPhone)}
                      className={`w-12 h-6 rounded-full transition-colors duration-300 ${profile.visibility.showPhone ? 'bg-[#10B981]' : 'bg-white/20'}`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${profile.visibility.showPhone ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h3 className="font-medium text-white">Show Salary Expectations</h3>
                      <p className="text-sm text-white/60">Display your expected salary range</p>
                    </div>
                    <button
                      onClick={() => handleVisibilityChange('showSalary', !profile.visibility.showSalary)}
                      className={`w-12 h-6 rounded-full transition-colors duration-300 ${profile.visibility.showSalary ? 'bg-[#10B981]' : 'bg-white/20'}`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${profile.visibility.showSalary ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h3 className="font-medium text-white">Allow Recruiter Contact</h3>
                      <p className="text-sm text-white/60">Let recruiters reach out to you directly</p>
                    </div>
                    <button
                      onClick={() => handleVisibilityChange('allowRecruiterContact', !profile.visibility.allowRecruiterContact)}
                      className={`w-12 h-6 rounded-full transition-colors duration-300 ${profile.visibility.allowRecruiterContact ? 'bg-[#10B981]' : 'bg-white/20'}`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform duration-300 ${profile.visibility.allowRecruiterContact ? 'translate-x-6' : 'translate-x-0.5'}`}></div>
                    </button>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Icon name="Database" className="w-5 h-5 text-[#EF4444]" />
                  Data Management
                </h2>
                <div className="space-y-4">
                  <button className="w-full p-4 bg-white/5 rounded-xl text-left hover:bg-white/10 transition-colors flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon name="Download" className="w-5 h-5 text-white/60" />
                      <div>
                        <div className="font-medium text-white">Download My Data</div>
                        <div className="text-sm text-white/60">Get a copy of all your data</div>
                      </div>
                    </div>
                    <Icon name="ChevronRight" className="w-5 h-5 text-white/40" />
                  </button>
                  <button className="w-full p-4 bg-[#EF4444]/10 rounded-xl text-left hover:bg-[#EF4444]/20 transition-colors flex items-center justify-between border border-[#EF4444]/30">
                    <div className="flex items-center gap-3">
                      <Icon name="Trash2" className="w-5 h-5 text-[#EF4444]" />
                      <div>
                        <div className="font-medium text-[#EF4444]">Delete Account</div>
                        <div className="text-sm text-white/60">Permanently delete your account and data</div>
                      </div>
                    </div>
                    <Icon name="ChevronRight" className="w-5 h-5 text-[#EF4444]/60" />
                  </button>
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </section>

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditing(false)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <GlassCard className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">Edit Profile</h2>
                <button
                  onClick={() => setIsEditing(false)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-white/70 mb-2">First Name</label>
                    <input
                      type="text"
                      value={editForm.firstName}
                      onChange={(e) => setEditForm(prev => ({ ...prev, firstName: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/70 mb-2">Last Name</label>
                    <input
                      type="text"
                      value={editForm.lastName}
                      onChange={(e) => setEditForm(prev => ({ ...prev, lastName: e.target.value }))}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Headline</label>
                  <input
                    type="text"
                    value={editForm.headline}
                    onChange={(e) => setEditForm(prev => ({ ...prev, headline: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Summary</label>
                  <textarea
                    value={editForm.summary}
                    onChange={(e) => setEditForm(prev => ({ ...prev, summary: e.target.value }))}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/70 mb-2">Location</label>
                  <input
                    type="text"
                    value={editForm.location}
                    onChange={(e) => setEditForm(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-sm text-white/70">Skills</label>
                    <button
                      onClick={() => setShowSkillModal(true)}
                      className="text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors flex items-center gap-1"
                    >
                      <Icon name="Plus" className="w-4 h-4" />
                      Add Skill
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {editForm.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-xl text-sm font-medium flex items-center gap-2 ${getSkillLevelColor(skill.level)}`}
                      >
                        {skill.name}
                        <button
                          onClick={() => handleRemoveSkill(skill.name)}
                          className="hover:opacity-70 transition-opacity"
                        >
                          <Icon name="X" className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={editForm.openToWork}
                    onChange={(e) => setEditForm(prev => ({ ...prev, openToWork: e.target.checked }))}
                    className="w-5 h-5 rounded border-white/20 bg-white/5 text-[#10B981] focus:ring-[#10B981]"
                  />
                  <label className="text-white">I'm open to work</label>
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="flex-1 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Icon name="Save" className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Add Skill Modal */}
      {showSkillModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowSkillModal(false)} />
          <div className="relative w-full max-w-md">
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Add Skill</h3>
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Enter skill name..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors"
                onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={() => setShowSkillModal(false)}
                  className="flex-1 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSkill}
                  className="flex-1 py-2 bg-[#5E6AD2] text-white rounded-lg hover:bg-[#5E6AD2]/80 transition-colors"
                >
                  Add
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

export default CandidateProfile;