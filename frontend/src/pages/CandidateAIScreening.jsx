import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import GlassCard from '../components/GlassCard';
import AnimatedBackground from '../components/AnimatedBackground';
import Icon from '../components/Icon';

const CandidateAIScreening = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [consentGiven, setConsentGiven] = useState(false);
  const [responseType, setResponseType] = useState('text');
  const [textResponse, setTextResponse] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionComplete, setSubmissionComplete] = useState(false);
  const recordingTimerRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [session, setSession] = useState(null);

  useEffect(() => {
    // TODO: connect API endpoint GET /api/screenings/:id
    const loadSession = async () => {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockSession = {
        id: sessionId,
        jobTitle: 'Senior Frontend Engineer',
        companyName: 'TechCorp',
        companyLogo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=100&h=100&fit=crop&auto=format',
        candidateName: 'Alex Thompson',
        estimatedTime: '20-30 minutes',
        status: 'in_progress',
        progress: 0,
        questions: [
          {
            id: 1,
            type: 'intro',
            title: 'Tell us about yourself',
            prompt: 'Please introduce yourself briefly. Share your background, what you\'re passionate about, and why you\'re interested in this role.',
            timeLimit: 180,
            allowedResponseTypes: ['video', 'audio', 'text'],
            tips: [
              'Keep it concise - aim for 2-3 minutes',
              'Highlight relevant experience',
              'Show your personality'
            ]
          },
          {
            id: 2,
            type: 'technical',
            title: 'Technical Problem Solving',
            prompt: 'Describe a challenging technical problem you\'ve solved recently. Walk us through your approach, the technologies involved, and the outcome.',
            timeLimit: 240,
            allowedResponseTypes: ['video', 'audio', 'text'],
            tips: [
              'Use the STAR method',
              'Be specific about technologies',
              'Explain your decision-making process'
            ]
          },
          {
            id: 3,
            type: 'behavioral',
            title: 'Team Collaboration',
            prompt: 'Tell us about a time when you had to work with a difficult team member or navigate a team conflict. How did you handle it?',
            timeLimit: 180,
            allowedResponseTypes: ['video', 'audio', 'text'],
            tips: [
              'Focus on your actions',
              'Describe the resolution',
              'Share what you learned'
            ]
          },
          {
            id: 4,
            type: 'situational',
            title: 'Handling Pressure',
            prompt: 'Imagine you\'re working on a critical feature with a tight deadline, and you discover a significant bug. How would you prioritize and communicate this situation?',
            timeLimit: 180,
            allowedResponseTypes: ['video', 'audio', 'text'],
            tips: [
              'Show your problem-solving approach',
              'Demonstrate communication skills',
              'Balance urgency with quality'
            ]
          },
          {
            id: 5,
            type: 'motivation',
            title: 'Career Goals',
            prompt: 'Where do you see yourself in 3-5 years? How does this role at TechCorp align with your career aspirations?',
            timeLimit: 120,
            allowedResponseTypes: ['video', 'audio', 'text'],
            tips: [
              'Be genuine about your goals',
              'Connect to the company mission',
              'Show growth mindset'
            ]
          }
        ],
        savedResponses: {}
      };

      setSession(mockSession);
      setResponses(mockSession.savedResponses || {});
      setIsLoading(false);
    };

    loadSession();
  }, [sessionId]);

  useEffect(() => {
    if (isRecording) {
      recordingTimerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    }

    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
      }
    };
  }, [isRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: responseType === 'video',
        audio: true
      });
      
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: responseType === 'video' ? 'video/webm' : 'audio/webm'
        });
        
        const currentQuestion = session.questions[currentQuestionIndex];
        setResponses(prev => ({
          ...prev,
          [currentQuestion.id]: {
            type: responseType,
            blob,
            duration: recordingTime,
            timestamp: new Date().toISOString()
          }
        }));

        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
    } catch (error) {
      console.error('Error accessing media devices:', error);
      alert('Unable to access camera/microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const saveTextResponse = () => {
    if (textResponse.trim()) {
      const currentQuestion = session.questions[currentQuestionIndex];
      setResponses(prev => ({
        ...prev,
        [currentQuestion.id]: {
          type: 'text',
          content: textResponse,
          timestamp: new Date().toISOString()
        }
      }));
      setTextResponse('');
    }
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < session.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTextResponse('');
      setRecordingTime(0);
    } else {
      setCurrentStep('review');
    }
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setTextResponse('');
      setRecordingTime(0);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // TODO: connect API endpoint POST /api/screenings/:id/upload
    // TODO: connect API endpoint POST /api/screenings/:id/submit
    
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    setIsSubmitting(false);
    setSubmissionComplete(true);
  };

  const getProgress = () => {
    if (!session) return 0;
    const answeredCount = Object.keys(responses).length;
    return Math.round((answeredCount / session.questions.length) * 100);
  };

  const currentQuestion = session?.questions[currentQuestionIndex];

  if (isLoading) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#5E6AD2] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/60">Loading your screening session...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (submissionComplete) {
    return (
      <div className="min-h-screen text-white font-sans">
        <AnimatedBackground />
        <Header />
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="container mx-auto px-4 md:px-6 max-w-2xl">
            <GlassCard className="p-8 md:p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center mx-auto mb-6">
                <Icon name="CheckCircle" className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Screening Complete!
              </h1>
              <p className="text-white/70 mb-8">
                Thank you for completing your AI screening for {session.jobTitle} at {session.companyName}. 
                Your responses have been submitted and will be reviewed by the hiring team.
              </p>
              <div className="p-4 bg-white/5 rounded-xl mb-8">
                <div className="flex items-center gap-3 justify-center">
                  <Icon name="Sparkles" className="w-5 h-5 text-[#F59E0B]" />
                  <span className="text-white/80">Your screening is now saved as a reusable artifact</span>
                </div>
                <p className="text-sm text-white/50 mt-2">
                  Future applications may automatically include this screening to save you time.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300"
                >
                  Go to Dashboard
                </button>
                <button
                  onClick={() => navigate('/jobs')}
                  className="px-6 py-3 bg-white/10 border border-white/20 text-white font-medium rounded-xl hover:bg-white/20 transition-all duration-300"
                >
                  Browse More Jobs
                </button>
              </div>
            </GlassCard>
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

      {/* Progress Tracker */}
      <section className="fixed top-20 left-0 right-0 z-40 bg-black/20 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-4 md:px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={session.companyLogo}
                alt={session.companyName}
                className="w-10 h-10 rounded-xl object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/100x100/5E6AD2/ffffff?text=' + session.companyName.charAt(0);
                }}
              />
              <div>
                <div className="font-medium text-white">{session.jobTitle}</div>
                <div className="text-sm text-white/60">{session.companyName}</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-2">
                <span className="text-sm text-white/60">Progress:</span>
                <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#5E6AD2] to-[#10B981] rounded-full transition-all duration-500"
                    style={{ width: `${getProgress()}%` }}
                  />
                </div>
                <span className="text-sm text-white font-medium">{getProgress()}%</span>
              </div>
              <div className="text-sm text-white/60">
                {currentStep === 'questions' && (
                  <span>Question {currentQuestionIndex + 1} of {session.questions.length}</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pt-40 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          {/* Intro Step */}
          {currentStep === 'intro' && (
            <div className="max-w-3xl mx-auto">
              <GlassCard className="p-6 md:p-10">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5E6AD2] to-[#0EA5E9] flex items-center justify-center mx-auto mb-6">
                    <Icon name="Sparkles" className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Welcome to Your AI Screening
                  </h1>
                  <p className="text-white/70">
                    Hi {session.candidateName}! This screening will help {session.companyName} understand your skills and experience better.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className="p-4 bg-white/5 rounded-xl text-center">
                    <Icon name="Clock" className="w-6 h-6 text-[#5E6AD2] mx-auto mb-2" />
                    <div className="font-medium text-white">{session.estimatedTime}</div>
                    <div className="text-sm text-white/60">Estimated Time</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl text-center">
                    <Icon name="HelpCircle" className="w-6 h-6 text-[#0EA5E9] mx-auto mb-2" />
                    <div className="font-medium text-white">{session.questions.length} Questions</div>
                    <div className="text-sm text-white/60">To Complete</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl text-center">
                    <Icon name="RefreshCcw" className="w-6 h-6 text-[#10B981] mx-auto mb-2" />
                    <div className="font-medium text-white">Reusable</div>
                    <div className="text-sm text-white/60">Save Time Later</div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-semibold text-white mb-4">What to Expect:</h3>
                  <ul className="space-y-3">
                    {[
                      'Answer questions via video, audio, or text - your choice',
                      'Take breaks anytime - your progress is auto-saved',
                      'Be yourself - there are no right or wrong answers',
                      'Your responses become reusable for future applications'
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-white/70">
                        <Icon name="Check" className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#5E6AD2]/10 border border-[#5E6AD2]/30 rounded-xl mb-8">
                  <div className="flex items-start gap-3">
                    <Icon name="Shield" className="w-5 h-5 text-[#5E6AD2] flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white mb-1">Privacy & Data Protection</h4>
                      <p className="text-sm text-white/70 mb-3">
                        Your responses are encrypted and stored securely. They will only be shared with {session.companyName} for this application. 
                        You can request deletion at any time.
                      </p>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consentGiven}
                          onChange={(e) => setConsentGiven(e.target.checked)}
                          className="w-5 h-5 rounded border-white/20 bg-white/5 text-[#5E6AD2] focus:ring-[#5E6AD2]"
                        />
                        <span className="text-sm text-white/80">
                          I understand and consent to the data processing as described
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentStep('questions')}
                  disabled={!consentGiven}
                  className="w-full py-4 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Start Screening
                  <Icon name="ArrowRight" className="w-5 h-5" />
                </button>
              </GlassCard>
            </div>
          )}

          {/* Questions Step */}
          {currentStep === 'questions' && currentQuestion && (
            <div className="max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Question Panel */}
                <div className="lg:col-span-2">
                  <GlassCard className="p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className={`px-3 py-1 rounded-lg text-xs font-medium ${
                        currentQuestion.type === 'technical' ? 'bg-[#EF4444]/20 text-[#EF4444]' :
                        currentQuestion.type === 'behavioral' ? 'bg-[#F59E0B]/20 text-[#F59E0B]' :
                        currentQuestion.type === 'situational' ? 'bg-[#8B5CF6]/20 text-[#8B5CF6]' :
                        'bg-[#0EA5E9]/20 text-[#0EA5E9]'
                      }`}>
                        {currentQuestion.type.charAt(0).toUpperCase() + currentQuestion.type.slice(1)}
                      </div>
                      <div className="text-sm text-white/60">
                        Time limit: {formatTime(currentQuestion.timeLimit)}
                      </div>
                    </div>

                    <h2 className="text-xl md:text-2xl font-bold text-white mb-4">
                      {currentQuestion.title}
                    </h2>

                    <p className="text-white/70 mb-6 leading-relaxed">
                      {currentQuestion.prompt}
                    </p>

                    {/* Response Type Selector */}
                    <div className="mb-6">
                      <label className="block text-sm text-white/60 mb-3">Choose how to respond:</label>
                      <div className="flex gap-3">
                        {currentQuestion.allowedResponseTypes.map((type) => (
                          <button
                            key={type}
                            onClick={() => setResponseType(type)}
                            className={`flex-1 p-4 rounded-xl border transition-all duration-300 ${
                              responseType === type
                                ? 'bg-[#5E6AD2]/20 border-[#5E6AD2] text-white'
                                : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                            }`}
                          >
                            <Icon
                              name={type === 'video' ? 'Video' : type === 'audio' ? 'Mic' : 'Type'}
                              className="w-6 h-6 mx-auto mb-2"
                            />
                            <div className="text-sm font-medium capitalize">{type}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Response Recorder */}
                    <div className="mb-6">
                      {responseType === 'text' ? (
                        <div>
                          <textarea
                            value={textResponse}
                            onChange={(e) => setTextResponse(e.target.value)}
                            rows={6}
                            placeholder="Type your response here..."
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[#5E6AD2] transition-colors resize-none"
                          />
                          <div className="flex justify-between items-center mt-3">
                            <span className="text-sm text-white/50">
                              {textResponse.length} characters
                            </span>
                            <button
                              onClick={saveTextResponse}
                              disabled={!textResponse.trim()}
                              className="px-4 py-2 bg-[#10B981] text-white rounded-lg font-medium hover:bg-[#059669] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              <Icon name="Save" className="w-4 h-4" />
                              Save Response
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          {!isRecording ? (
                            <>
                              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                                <Icon
                                  name={responseType === 'video' ? 'Video' : 'Mic'}
                                  className="w-8 h-8 text-white/60"
                                />
                              </div>
                              <p className="text-white/60 mb-4">
                                Click the button below to start recording your {responseType} response
                              </p>
                              <button
                                onClick={startRecording}
                                className="px-6 py-3 bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#EF4444]/30 transition-all duration-300 flex items-center gap-2 mx-auto"
                              >
                                <Icon name="Circle" className="w-5 h-5" />
                                Start Recording
                              </button>
                            </>
                          ) : (
                            <>
                              <div className="w-20 h-20 rounded-full bg-[#EF4444] flex items-center justify-center mx-auto mb-4 animate-pulse">
                                <Icon
                                  name={responseType === 'video' ? 'Video' : 'Mic'}
                                  className="w-8 h-8 text-white"
                                />
                              </div>
                              <div className="text-3xl font-bold text-white mb-2">
                                {formatTime(recordingTime)}
                              </div>
                              <p className="text-white/60 mb-4">Recording in progress...</p>
                              <button
                                onClick={stopRecording}
                                className="px-6 py-3 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all duration-300 flex items-center gap-2 mx-auto"
                              >
                                <Icon name="Square" className="w-5 h-5" />
                                Stop Recording
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Response Status */}
                    {responses[currentQuestion.id] && (
                      <div className="p-4 bg-[#10B981]/10 border border-[#10B981]/30 rounded-xl mb-6">
                        <div className="flex items-center gap-3">
                          <Icon name="CheckCircle" className="w-5 h-5 text-[#10B981]" />
                          <div>
                            <span className="font-medium text-white">Response saved!</span>
                            <span className="text-sm text-white/60 ml-2">
                              ({responses[currentQuestion.id].type})
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Navigation */}
                    <div className="flex justify-between">
                      <button
                        onClick={goToPreviousQuestion}
                        disabled={currentQuestionIndex === 0}
                        className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        <Icon name="ArrowLeft" className="w-5 h-5" />
                        Previous
                      </button>
                      <button
                        onClick={goToNextQuestion}
                        className="px-6 py-3 bg-gradient-to-r from-[#5E6AD2] to-[#0EA5E9] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#5E6AD2]/30 transition-all duration-300 flex items-center gap-2"
                      >
                        {currentQuestionIndex === session.questions.length - 1 ? 'Review' : 'Next'}
                        <Icon name="ArrowRight" className="w-5 h-5" />
                      </button>
                    </div>
                  </GlassCard>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Tips */}
                  <GlassCard className="p-6">
                    <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                      <Icon name="Lightbulb" className="w-5 h-5 text-[#F59E0B]" />
                      Tips for this question
                    </h3>
                    <ul className="space-y-3">
                      {currentQuestion.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-white/70">
                          <Icon name="ChevronRight" className="w-4 h-4 text-[#5E6AD2] flex-shrink-0 mt-0.5" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>

                  {/* Question Navigator */}
                  <GlassCard className="p-6">
                    <h3 className="font-semibold text-white mb-4">Questions</h3>
                    <div className="space-y-2">
                      {session.questions.map((q, idx) => (
                        <button
                          key={q.id}
                          onClick={() => setCurrentQuestionIndex(idx)}
                          className={`w-full p-3 rounded-xl text-left transition-all duration-300 flex items-center gap-3 ${
                            idx === currentQuestionIndex
                              ? 'bg-[#5E6AD2]/20 border border-[#5E6AD2]'
                              : responses[q.id]
                                ? 'bg-[#10B981]/10 border border-[#10B981]/30'
                                : 'bg-white/5 border border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            responses[q.id] ? 'bg-[#10B981]' : 'bg-white/10'
                          }`}>
                            {responses[q.id] ? (
                              <Icon name="Check" className="w-4 h-4 text-white" />
                            ) : (
                              <span className="text-sm font-medium text-white/70">{idx + 1}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-white truncate">{q.title}</div>
                            <div className="text-xs text-white/50 capitalize">{q.type}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              </div>
            </div>
          )}

          {/* Review Step */}
          {currentStep === 'review' && (
            <div className="max-w-3xl mx-auto">
              <GlassCard className="p-6 md:p-10">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center mx-auto mb-6">
                    <Icon name="ClipboardCheck" className="w-8 h-8 text-white" />
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Review Your Responses
                  </h1>
                  <p className="text-white/70">
                    Please review your responses before submitting. You can go back to make changes if needed.
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {session.questions.map((question, idx) => (
                    <div
                      key={question.id}
                      className={`p-4 rounded-xl border ${
                        responses[question.id]
                          ? 'bg-[#10B981]/10 border-[#10B981]/30'
                          : 'bg-[#EF4444]/10 border-[#EF4444]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                            responses[question.id] ? 'bg-[#10B981]' : 'bg-[#EF4444]'
                          }`}>
                            <Icon
                              name={responses[question.id] ? 'Check' : 'AlertCircle'}
                              className="w-4 h-4 text-white"
                            />
                          </div>
                          <div>
                            <div className="font-medium text-white">{question.title}</div>
                            <div className="text-sm text-white/60">
                              {responses[question.id]
                                ? `Answered via ${responses[question.id].type}`
                                : 'Not answered'}
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setCurrentQuestionIndex(idx);
                            setCurrentStep('questions');
                          }}
                          className="text-sm text-[#5E6AD2] hover:text-[#0EA5E9] transition-colors"
                        >
                          {responses[question.id] ? 'Edit' : 'Answer'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-white/5 rounded-xl mb-8">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Completion Status</span>
                    <span className={`font-bold ${
                      getProgress() === 100 ? 'text-[#10B981]' : 'text-[#F59E0B]'
                    }`}>
                      {Object.keys(responses).length} of {session.questions.length} answered
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setCurrentStep('questions')}
                    className="flex-1 py-4 bg-white/10 border border-white/20 text-white rounded-xl font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <Icon name="ArrowLeft" className="w-5 h-5" />
                    Back to Questions
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || Object.keys(responses).length === 0}
                    className="flex-1 py-4 bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#10B981]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Icon name="Send" className="w-5 h-5" />
                        Submit Screening
                      </>
                    )}
                  </button>
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CandidateAIScreening;