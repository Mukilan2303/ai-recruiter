import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const IntakeForm = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const autoSaveTimerRef = useRef(null);

  const [formData, setFormData] = useState({
    roleDetails: {
      title: '',
      department: '',
      reportingTo: '',
      teamSize: '',
      workStyle: 'hybrid',
      travelRequired: 'none',
      startDate: '',
      seniorityLevel: 'senior',
      budgetRange: { min: '', max: '' }
    },
    cultureFit: {
      workEnvironment: [],
      communicationStyle: '',
      decisionMaking: '',
      feedbackPreference: '',
      teamDynamics: [],
      values: []
    },
    technicalRequirements: {
      requiredSkills: [],
      preferredSkills: [],
      yearsExperience: '',
      educationLevel: '',
      certifications: [],
      tools: []
    },
    softSkills: {
      leadership: 3,
      communication: 3,
      problemSolving: 3,
      adaptability: 3,
      teamwork: 3,
      creativity: 3,
      timeManagement: 3,
      emotionalIntelligence: 3
    },
    dealBreakers: {
      mustHave: [],
      cannotHave: [],
      minimumExperience: '',
      locationRequirements: '',
      availabilityRequirements: ''
    },
    niceToHaves: {
      bonusSkills: [],
      industryExperience: [],
      languages: [],
      additionalPreferences: ''
    }
  });

  const steps = [
    { key: 'roleDetails', label: 'Role Details', icon: 'Briefcase', description: 'Define the core aspects of the role' },
    { key: 'cultureFit', label: 'Culture Fit', icon: 'Heart', description: 'Describe your ideal candidate personality' },
    { key: 'technicalRequirements', label: 'Technical Skills', icon: 'Code', description: 'Specify required technical abilities' },
    { key: 'softSkills', label: 'Soft Skills', icon: 'Users', description: 'Rate importance of soft skills' },
    { key: 'dealBreakers', label: 'Deal Breakers', icon: 'ShieldAlert', description: 'Define non-negotiable requirements' },
    { key: 'niceToHaves', label: 'Nice to Haves', icon: 'Sparkles', description: 'Add bonus qualifications' },
    { key: 'preview', label: 'Preview & Submit', icon: 'Eye', description: 'Review and finalize your preferences' }
  ];

  const job = {
    id: jobId,
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    company: 'TechCorp'
  };

  useEffect(() => {
    // TODO: connect API endpoint GET /api/intake/:id
    const loadIntake = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setFormData(prev => ({
        ...prev,
        roleDetails: {
          ...prev.roleDetails,
          title: job.title,
          department: job.department
        }
      }));
      
      setIsLoading(false);
    };
    
    loadIntake();
  }, [jobId]);

  const autoSave = useCallback(async () => {
    setIsSaving(true);
    // TODO: connect API endpoint PUT /api/intake/:id
    await new Promise(resolve => setTimeout(resolve, 800));
    setLastSaved(new Date());
    setIsSaving(false);
  }, [formData]);

  useEffect(() => {
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }
    
    autoSaveTimerRef.current = setTimeout(() => {
      if (!isLoading) {
        autoSave();
      }
    }, 3000);

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [formData, isLoading, autoSave]);

  const updateFormData = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const toggleArrayItem = (section, field, item) => {
    setFormData(prev => {
      const currentArray = prev[section][field] || [];
      const newArray = currentArray.includes(item)
        ? currentArray.filter(i => i !== item)
        : [...currentArray, item];
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: newArray
        }
      };
    });
  };

  const addCustomItem = (section, field, item) => {
    if (item.trim()) {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: [...(prev[section][field] || []), item.trim()]
        }
      }));
    }
  };

  const removeArrayItem = (section, field, index) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: prev[section][field].filter((_, i) => i !== index)
      }
    }));
  };

  const handleSubmit = async () => {
    // TODO: connect API endpoint POST /api/intake
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    navigate(`/dashboard/jobs/${jobId}`);
  };

  const calculateMatchVector = () => {
    const vector = {
      technicalWeight: formData.technicalRequirements.requiredSkills.length * 10,
      softSkillsWeight: Object.values(formData.softSkills).reduce((a, b) => a + b, 0),
      cultureFitWeight: formData.cultureFit.values.length * 8,
      experienceWeight: parseInt(formData.technicalRequirements.yearsExperience) || 0,
      dealBreakersCount: formData.dealBreakers.mustHave.length + formData.dealBreakers.cannotHave.length,
      bonusFactors: formData.niceToHaves.bonusSkills.length
    };
    return vector;
  };

  const getCompletionPercentage = () => {
    let filled = 0;
    let total = 0;

    const checkSection = (section, fields) => {
      fields.forEach(field => {
        total++;
        const value = formData[section][field];
        if (Array.isArray(value)) {
          if (value.length > 0) filled++;
        } else if (typeof value === 'object') {
          if (Object.values(value).some(v => v)) filled++;
        } else if (value) {
          filled++;
        }
      });
    };

    checkSection('roleDetails', ['title', 'department', 'workStyle', 'seniorityLevel']);
    checkSection('cultureFit', ['workEnvironment', 'communicationStyle', 'values']);
    checkSection('technicalRequirements', ['requiredSkills', 'yearsExperience']);
    checkSection('dealBreakers', ['mustHave']);

    return Math.round((filled / total) * 100);
  };

  const workEnvironmentOptions = ['Fast-paced', 'Structured', 'Collaborative', 'Independent', 'Innovative', 'Stable'];
  const communicationOptions = ['Direct', 'Diplomatic', 'Detailed', 'Concise', 'Formal', 'Casual'];
  const valuesOptions = ['Innovation', 'Quality', 'Speed', 'Customer Focus', 'Teamwork', 'Integrity', 'Growth', 'Balance'];
  const teamDynamicsOptions = ['Cross-functional', 'Agile', 'Remote-first', 'In-person', 'Async communication', 'Daily standups'];
  
  const technicalSkillsOptions = ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'Go', 'AWS', 'Docker', 'Kubernetes', 'GraphQL', 'REST APIs', 'SQL', 'NoSQL', 'Git', 'CI/CD', 'Testing'];
  const toolsOptions = ['VS Code', 'Figma', 'Jira', 'Slack', 'GitHub', 'GitLab', 'AWS Console', 'Datadog', 'New Relic'];
  const certificationOptions = ['AWS Certified', 'Google Cloud', 'Kubernetes', 'Scrum Master', 'PMP', 'Security+'];

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading intake form...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const renderStepContent = () => {
    switch (steps[currentStep].key) {
      case 'roleDetails':
        return (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/70 mb-2">Job Title</label>
                <input
                  type="text"
                  value={formData.roleDetails.title}
                  onChange={(e) => updateFormData('roleDetails', 'title', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  placeholder="e.g., Senior Frontend Engineer"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Department</label>
                <input
                  type="text"
                  value={formData.roleDetails.department}
                  onChange={(e) => updateFormData('roleDetails', 'department', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  placeholder="e.g., Engineering"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/70 mb-2">Reports To</label>
                <input
                  type="text"
                  value={formData.roleDetails.reportingTo}
                  onChange={(e) => updateFormData('roleDetails', 'reportingTo', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  placeholder="e.g., VP of Engineering"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Team Size</label>
                <select
                  value={formData.roleDetails.teamSize}
                  onChange={(e) => updateFormData('roleDetails', 'teamSize', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1a1a2e]">Select team size</option>
                  <option value="1-5" className="bg-[#1a1a2e]">1-5 people</option>
                  <option value="6-10" className="bg-[#1a1a2e]">6-10 people</option>
                  <option value="11-20" className="bg-[#1a1a2e]">11-20 people</option>
                  <option value="20+" className="bg-[#1a1a2e]">20+ people</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Work Style</label>
              <div className="flex flex-wrap gap-3">
                {['remote', 'hybrid', 'onsite'].map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => updateFormData('roleDetails', 'workStyle', style)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${formData.roleDetails.workStyle === style
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {style.charAt(0).toUpperCase() + style.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Seniority Level</label>
              <div className="flex flex-wrap gap-3">
                {['junior', 'mid', 'senior', 'lead', 'principal'].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => updateFormData('roleDetails', 'seniorityLevel', level)}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${formData.roleDetails.seniorityLevel === level
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/70 mb-2">Budget Min ($)</label>
                <input
                  type="number"
                  value={formData.roleDetails.budgetRange.min}
                  onChange={(e) => updateFormData('roleDetails', 'budgetRange', { ...formData.roleDetails.budgetRange, min: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  placeholder="100000"
                />
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Budget Max ($)</label>
                <input
                  type="number"
                  value={formData.roleDetails.budgetRange.max}
                  onChange={(e) => updateFormData('roleDetails', 'budgetRange', { ...formData.roleDetails.budgetRange, max: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  placeholder="150000"
                />
              </div>
            </div>
          </div>
        );

      case 'cultureFit':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm text-white/70 mb-3">Work Environment Preferences</label>
              <div className="flex flex-wrap gap-2">
                {workEnvironmentOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleArrayItem('cultureFit', 'workEnvironment', option)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.cultureFit.workEnvironment.includes(option)
                      ? 'bg-[#10B981] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Communication Style</label>
              <div className="flex flex-wrap gap-2">
                {communicationOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateFormData('cultureFit', 'communicationStyle', option)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.cultureFit.communicationStyle === option
                      ? 'bg-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Team Dynamics</label>
              <div className="flex flex-wrap gap-2">
                {teamDynamicsOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => toggleArrayItem('cultureFit', 'teamDynamics', option)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.cultureFit.teamDynamics.includes(option)
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Core Values (Select up to 5)</label>
              <div className="flex flex-wrap gap-2">
                {valuesOptions.map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      if (formData.cultureFit.values.includes(value) || formData.cultureFit.values.length < 5) {
                        toggleArrayItem('cultureFit', 'values', value);
                      }
                    }}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.cultureFit.values.includes(value)
                      ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
              <p className="text-xs text-white/50 mt-2">{formData.cultureFit.values.length}/5 selected</p>
            </div>
          </div>
        );

      case 'technicalRequirements':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm text-white/70 mb-3">Required Skills</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {technicalSkillsOptions.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleArrayItem('technicalRequirements', 'requiredSkills', skill)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.technicalRequirements.requiredSkills.includes(skill)
                      ? 'bg-[#EF4444] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add custom skill..."
                  className="flex-1 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#5E6AD2] transition-colors"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addCustomItem('technicalRequirements', 'requiredSkills', e.target.value);
                      e.target.value = '';
                    }
                  }}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Preferred Skills (Nice to have)</label>
              <div className="flex flex-wrap gap-2">
                {technicalSkillsOptions.filter(s => !formData.technicalRequirements.requiredSkills.includes(s)).map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleArrayItem('technicalRequirements', 'preferredSkills', skill)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.technicalRequirements.preferredSkills.includes(skill)
                      ? 'bg-[#F59E0B] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/70 mb-2">Years of Experience</label>
                <select
                  value={formData.technicalRequirements.yearsExperience}
                  onChange={(e) => updateFormData('technicalRequirements', 'yearsExperience', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1a1a2e]">Select experience</option>
                  <option value="1-2" className="bg-[#1a1a2e]">1-2 years</option>
                  <option value="3-5" className="bg-[#1a1a2e]">3-5 years</option>
                  <option value="5-7" className="bg-[#1a1a2e]">5-7 years</option>
                  <option value="7-10" className="bg-[#1a1a2e]">7-10 years</option>
                  <option value="10+" className="bg-[#1a1a2e]">10+ years</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-2">Education Level</label>
                <select
                  value={formData.technicalRequirements.educationLevel}
                  onChange={(e) => updateFormData('technicalRequirements', 'educationLevel', e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors appearance-none cursor-pointer"
                >
                  <option value="" className="bg-[#1a1a2e]">No preference</option>
                  <option value="highschool" className="bg-[#1a1a2e]">High School</option>
                  <option value="bachelors" className="bg-[#1a1a2e]">Bachelor's Degree</option>
                  <option value="masters" className="bg-[#1a1a2e]">Master's Degree</option>
                  <option value="phd" className="bg-[#1a1a2e]">PhD</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Tools & Platforms</label>
              <div className="flex flex-wrap gap-2">
                {toolsOptions.map((tool) => (
                  <button
                    key={tool}
                    type="button"
                    onClick={() => toggleArrayItem('technicalRequirements', 'tools', tool)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.technicalRequirements.tools.includes(tool)
                      ? 'bg-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {tool}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'softSkills':
        return (
          <div className="space-y-6">
            <p className="text-white/60">Rate the importance of each soft skill (1 = Low, 5 = Critical)</p>
            {Object.entries(formData.softSkills).map(([skill, value]) => (
              <div key={skill} className="p-4 bg-white/5 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-white capitalize">
                    {skill.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-[#5E6AD2] font-bold">{value}/5</span>
                </div>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => updateFormData('softSkills', skill, rating)}
                      className={`flex-1 py-2 rounded-lg font-medium transition-all duration-300 ${value >= rating
                        ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                        : 'bg-white/10 text-white/50 hover:bg-white/20'
                      }`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'dealBreakers':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm text-white/70 mb-3">
                <span className="flex items-center gap-2">
                  <Icon name="CheckCircle" className="w-4 h-4 text-[#10B981]" />
                  Must Have (Non-negotiable)
                </span>
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.dealBreakers.mustHave.map((item, index) => (
                  <span key={index} className="px-3 py-2 bg-[#10B981]/20 text-[#10B981] rounded-xl text-sm flex items-center gap-2">
                    {item}
                    <button
                      type="button"
                      onClick={() => removeArrayItem('dealBreakers', 'mustHave', index)}
                      className="hover:text-white transition-colors"
                    >
                      <Icon name="X" className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                placeholder="Add must-have requirement and press Enter..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#10B981] transition-colors"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addCustomItem('dealBreakers', 'mustHave', e.target.value);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">
                <span className="flex items-center gap-2">
                  <Icon name="XCircle" className="w-4 h-4 text-[#EF4444]" />
                  Cannot Have (Automatic Rejection)
                </span>
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.dealBreakers.cannotHave.map((item, index) => (
                  <span key={index} className="px-3 py-2 bg-[#EF4444]/20 text-[#EF4444] rounded-xl text-sm flex items-center gap-2">
                    {item}
                    <button
                      type="button"
                      onClick={() => removeArrayItem('dealBreakers', 'cannotHave', index)}
                      className="hover:text-white transition-colors"
                    >
                      <Icon name="X" className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                placeholder="Add deal-breaker and press Enter..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#EF4444] transition-colors"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addCustomItem('dealBreakers', 'cannotHave', e.target.value);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-2">Location Requirements</label>
              <input
                type="text"
                value={formData.dealBreakers.locationRequirements}
                onChange={(e) => updateFormData('dealBreakers', 'locationRequirements', e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                placeholder="e.g., Must be within PST timezone, US work authorization required"
              />
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-2">Availability Requirements</label>
              <input
                type="text"
                value={formData.dealBreakers.availabilityRequirements}
                onChange={(e) => updateFormData('dealBreakers', 'availabilityRequirements', e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors"
                placeholder="e.g., Can start within 2 weeks, Available for on-call"
              />
            </div>
          </div>
        );

      case 'niceToHaves':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm text-white/70 mb-3">Bonus Skills</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.niceToHaves.bonusSkills.map((item, index) => (
                  <span key={index} className="px-3 py-2 bg-[#F59E0B]/20 text-[#F59E0B] rounded-xl text-sm flex items-center gap-2">
                    {item}
                    <button
                      type="button"
                      onClick={() => removeArrayItem('niceToHaves', 'bonusSkills', index)}
                      className="hover:text-white transition-colors"
                    >
                      <Icon name="X" className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                placeholder="Add bonus skill and press Enter..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#F59E0B] transition-colors"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addCustomItem('niceToHaves', 'bonusSkills', e.target.value);
                    e.target.value = '';
                  }
                }}
              />
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Industry Experience</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {['SaaS', 'FinTech', 'HealthTech', 'E-commerce', 'Enterprise', 'Startup', 'Gaming', 'AI/ML'].map((industry) => (
                  <button
                    key={industry}
                    type="button"
                    onClick={() => toggleArrayItem('niceToHaves', 'industryExperience', industry)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.niceToHaves.industryExperience.includes(industry)
                      ? 'bg-[#8B5CF6] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-3">Languages</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {['English', 'Spanish', 'Mandarin', 'French', 'German', 'Japanese', 'Portuguese'].map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => toggleArrayItem('niceToHaves', 'languages', lang)}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${formData.niceToHaves.languages.includes(lang)
                      ? 'bg-[#0EA5E9] text-white'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm text-white/70 mb-2">Additional Preferences</label>
              <textarea
                value={formData.niceToHaves.additionalPreferences}
                onChange={(e) => updateFormData('niceToHaves', 'additionalPreferences', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                placeholder="Any other preferences or context that would help find the perfect candidate..."
              />
            </div>
          </div>
        );

      case 'preview':
        const matchVector = calculateMatchVector();
        return (
          <div className="space-y-6">
            <GlassCard className="p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Icon name="Zap" className="w-5 h-5 text-[#F59E0B]" />
                Matching Vector Preview
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(matchVector).map(([key, value]) => (
                  <div key={key} className="p-3 bg-white/5 rounded-xl">
                    <div className="text-2xl font-bold text-[#5E6AD2]">{value}</div>
                    <div className="text-xs text-white/60 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <div className="grid md:grid-cols-2 gap-6">
              <GlassCard className="p-6">
                <h4 className="font-semibold text-white mb-3">Role Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-white/60">Title:</span><span className="text-white">{formData.roleDetails.title || '-'}</span></div>
                  <div className="flex justify-between"><span className="text-white/60">Department:</span><span className="text-white">{formData.roleDetails.department || '-'}</span></div>
                  <div className="flex justify-between"><span className="text-white/60">Work Style:</span><span className="text-white capitalize">{formData.roleDetails.workStyle}</span></div>
                  <div className="flex justify-between"><span className="text-white/60">Seniority:</span><span className="text-white capitalize">{formData.roleDetails.seniorityLevel}</span></div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h4 className="font-semibold text-white mb-3">Requirements Overview</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-white/60">Required Skills:</span><span className="text-white">{formData.technicalRequirements.requiredSkills.length}</span></div>
                  <div className="flex justify-between"><span className="text-white/60">Must Haves:</span><span className="text-white">{formData.dealBreakers.mustHave.length}</span></div>
                  <div className="flex justify-between"><span className="text-white/60">Deal Breakers:</span><span className="text-white">{formData.dealBreakers.cannotHave.length}</span></div>
                  <div className="flex justify-between"><span className="text-white/60">Nice to Haves:</span><span className="text-white">{formData.niceToHaves.bonusSkills.length}</span></div>
                </div>
              </GlassCard>
            </div>

            {formData.technicalRequirements.requiredSkills.length > 0 && (
              <GlassCard className="p-6">
                <h4 className="font-semibold text-white mb-3">Required Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {formData.technicalRequirements.requiredSkills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-[#EF4444]/20 text-[#EF4444] rounded-lg text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}

            {formData.cultureFit.values.length > 0 && (
              <GlassCard className="p-6">
                <h4 className="font-semibold text-white mb-3">Culture Values</h4>
                <div className="flex flex-wrap gap-2">
                  {formData.cultureFit.values.map((value, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-[#5E6AD2]/20 text-[#5E6AD2] rounded-lg text-sm">
                      {value}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen text-white font-sans">
      <AnimatedBackground />
      <Header />

      {/* Page Header */}
      <section className="relative pt-28 pb-4 md:pt-32 md:pb-6">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
            <Icon name="ChevronRight" className="w-4 h-4" />
            <Link to="/dashboard/jobs" className="hover:text-white transition-colors">Jobs</Link>
            <Icon name="ChevronRight" className="w-4 h-4" />
            <span className="text-white">Intake Form</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Intake Form: {job.title}
              </h1>
              <p className="text-white/60 mt-1">Define your hiring preferences for better AI matching</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                {isSaving ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[#5E6AD2] border-t-transparent rounded-full animate-spin" />
                    <span className="text-white/60">Saving...</span>
                  </>
                ) : lastSaved ? (
                  <>
                    <Icon name="Check" className="w-4 h-4 text-[#10B981]" />
                    <span className="text-white/60">Saved {lastSaved.toLocaleTimeString()}</span>
                  </>
                ) : null}
              </div>

              <div className="flex items-center gap-2">
                <div className="text-sm text-white/60">{getCompletionPercentage()}% complete</div>
                <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#10B981] rounded-full transition-all duration-500"
                    style={{ width: `${getCompletionPercentage()}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stepper */}
      <section className="py-4">
        <div className="container mx-auto px-4 md:px-6">
          <div className="overflow-x-auto pb-2">
            <div className="flex gap-2" style={{ minWidth: 'max-content' }}>
              {steps.map((step, index) => (
                <button
                  key={step.key}
                  onClick={() => setCurrentStep(index)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${currentStep === index
                    ? 'bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white'
                    : index < currentStep
                      ? 'bg-[#10B981]/20 text-[#10B981]'
                      : 'bg-white/10 text-white/60 hover:bg-white/20'
                  }`}
                >
                  <Icon name={step.icon} className="w-4 h-4" />
                  <span className="hidden md:inline">{step.label}</span>
                  <span className="md:hidden">{index + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form Content */}
      <section className="py-6">
        <div className="container mx-auto px-4 md:px-6">
          <GlassCard className="p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center">
                <Icon name={steps[currentStep].icon} className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{steps[currentStep].label}</h2>
                <p className="text-sm text-white/60">{steps[currentStep].description}</p>
              </div>
            </div>

            {renderStepContent()}

            <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
              <button
                onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
                disabled={currentStep === 0}
                className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Icon name="ArrowLeft" className="w-5 h-5" />
                Previous
              </button>

              {currentStep === steps.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  disabled={isSaving}
                  className="px-6 py-3 bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#10B981]/30 transition-all duration-300 flex items-center gap-2 disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Icon name="Check" className="w-5 h-5" />
                      Submit Intake
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={() => setCurrentStep(prev => Math.min(steps.length - 1, prev + 1))}
                  className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 flex items-center gap-2"
                >
                  Next
                  <Icon name="ArrowRight" className="w-5 h-5" />
                </button>
              )}
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default IntakeForm;