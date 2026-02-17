import React from 'react';
import { Routes, Route } from 'react-router-dom';
import CandidateProfile from '@pages/CandidateProfile';
import Home from '@pages/Home';
import HowItWorks from '@pages/HowItWorks';
import IntakeForm from '@pages/IntakeForm';
import JobListings from '@pages/JobListings';
import CandidateDetailManager from '@pages/CandidateDetailManager';
import JobDetail from '@pages/JobDetail';
import CandidateAIScreening from '@pages/CandidateAIScreening';
import Interviews from '@pages/Interviews';
import JobPipeline from '@pages/JobPipeline';
import AboutTrust from '@pages/AboutTrust';
import Dashboard from '@pages/Dashboard';
import DashboardJobs from '@pages/DashboardJobs';
import ForCandidates from '@pages/ForCandidates';
import ForEmployers from '@pages/ForEmployers';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/candidateprofile" element={<CandidateProfile />} />
        <Route path="/howitworks" element={<HowItWorks />} />
        <Route path="/intakeform" element={<IntakeForm />} />
        <Route path="/joblistings" element={<JobListings />} />
        <Route path="/candidatedetailmanager" element={<CandidateDetailManager />} />
        <Route path="/jobdetail" element={<JobDetail />} />
        <Route path="/candidateaiscreening" element={<CandidateAIScreening />} />
        <Route path="/dashboard/interviews" element={<Interviews />} />
        <Route path="/jobpipeline" element={<JobPipeline />} />
        <Route path="/abouttrust" element={<AboutTrust />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboardjobs" element={<DashboardJobs />} />
        <Route path="/forcandidates" element={<ForCandidates />} />
        <Route path="/foremployers" element={<ForEmployers />} />
      </Routes>
    </div>
  );
}

export default App;