'use client';

import React, { useState, useMemo } from 'react';
import { Job, initialJobs, MOCK_TRADES } from '@/lib/constants';
import JobCard from '@/components/JobCard';
import JobForm from '@/components/JobForm';
import DashboardSummary from '@/components/DashboardSummary';
import JobFilters from '@/components/JobFilters';
import MobileDashboard from '@/components/MobileDashboard';

import WeeklyView from '@/components/WeeklyView';
import InvoiceGenerator from '@/components/InvoiceGenerator';
import TaxCalculator from '@/components/TaxCalculator';
import JobMap from '@/components/JobMap';
import AIAssistant from '@/components/AIAssistant';

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [showForm, setShowForm] = useState(false);
  const [selectedTrade, setSelectedTrade] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileView, setIsMobileView] = useState(false);

  // Handlers
  const handleAddJob = (newJob: Omit<Job, 'id' | 'status'>) => {
    const job: Job = {
      ...newJob,
      id: jobs.length + 1,
      status: 'Scheduled',
    };
    setJobs([...jobs, job]);
    setShowForm(false);
  };

  const handleStatusChange = (jobId: number, newStatus: Job['status']) => {
    setJobs(prevJobs =>
      prevJobs.map(job =>
        job.id === jobId ? { ...job, status: newStatus } : job
      )
    );
  };

  // Filtered and Sorted Jobs
  const filteredAndSortedJobs = useMemo(() => {
    let filteredJobs = jobs;

    // 1. Filter by Trade
    if (selectedTrade) {
      filteredJobs = filteredJobs.filter(job => job.trade === selectedTrade);
    }

    // 2. Filter by Search Term (Title or Client)
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      filteredJobs = filteredJobs.filter(
        job => job.title.toLowerCase().includes(lowerSearch) || job.client.toLowerCase().includes(lowerSearch) || job.address.toLowerCase().includes(lowerSearch)
      );
    }

    // 3. Sort by Time (simple string comparison works for HH:MM format)
    return filteredJobs.sort((a, b) => a.time.localeCompare(b.time));
  }, [jobs, selectedTrade, searchTerm]);

  const [activeDesktopTab, setActiveDesktopTab] = useState<'dashboard' | 'schedule' | 'invoices' | 'taxes' | 'map'>('dashboard');

  if (isMobileView) {
    return (
      <>
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setIsMobileView(false)}
            className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold border border-white/30 hover:bg-white/30 transition-all"
          >
            Switch to Desktop
          </button>
        </div>
        <MobileDashboard jobs={jobs} onStatusChange={handleStatusChange} onAddJob={handleAddJob} />
      </>
    );
  }

  const renderDesktopContent = () => {
    switch (activeDesktopTab) {
      case 'schedule':
        return <WeeklyView jobs={jobs} />;
      case 'invoices':
        return <InvoiceGenerator jobs={jobs} />;
      case 'map':
        return <JobMap jobs={jobs} />;
      case 'taxes':
        return (
          <div className="max-w-2xl mx-auto bg-gray-900 p-8 rounded-xl">
            <TaxCalculator />
          </div>
        );
      case 'dashboard':
      default:
        return (
          <>
            <DashboardSummary jobs={jobs} />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
              <div className="lg:col-span-2 space-y-8">
                <JobFilters
                  searchTerm={searchTerm}
                  setSearchTerm={setSearchTerm}
                  selectedTrade={selectedTrade}
                  setSelectedTrade={setSelectedTrade}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredAndSortedJobs.map(job => (
                    <JobCard key={job.id} job={job} onStatusChange={handleStatusChange} />
                  ))}
                  {filteredAndSortedJobs.length === 0 && (
                    <p className="text-gray-500 col-span-2 text-center py-8">No jobs found matching your criteria.</p>
                  )}
                </div>
              </div>
              <div>
                <JobForm onAddJob={handleAddJob} onToggleForm={() => setShowForm(!showForm)} />
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 md:p-8 relative">
      <header className="mb-8 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
        <div className="flex items-center gap-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">TradePro Dashboard</h1>
            <p className="text-gray-500">Manage your trades business efficiently.</p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveDesktopTab('dashboard')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeDesktopTab === 'dashboard' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveDesktopTab('schedule')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeDesktopTab === 'schedule' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Schedule
            </button>
            <button
              onClick={() => setActiveDesktopTab('map')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeDesktopTab === 'map' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Map
            </button>
            <button
              onClick={() => setActiveDesktopTab('invoices')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeDesktopTab === 'invoices' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Invoices
            </button>
            <button
              onClick={() => setActiveDesktopTab('taxes')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeDesktopTab === 'taxes' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
            >
              Taxes
            </button>
          </nav>
        </div>

        <button
          onClick={() => setIsMobileView(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
        >
          Switch to Mobile App
        </button>
      </header>

      {renderDesktopContent()}

      {/* AI Assistant for Desktop */}
      <AIAssistant onAddJob={handleAddJob} />
    </div>
  );
}
