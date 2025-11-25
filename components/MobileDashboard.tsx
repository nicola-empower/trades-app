import React, { useState } from 'react';
import { Job } from '@/lib/constants';
import { Home, Briefcase, FileText, DollarSign, CheckCircle, Map as MapIcon } from 'lucide-react';
import TaxCalculator from './TaxCalculator';
import WeeklyView from './WeeklyView';
import InvoiceGenerator from './InvoiceGenerator';
import JobMap from './JobMap';
import AIAssistant from './AIAssistant';

interface MobileDashboardProps {
    jobs: Job[];
    onStatusChange: (jobId: number, newStatus: Job['status']) => void;
    onAddJob?: (job: Omit<Job, 'id' | 'status'>) => void;
}

export default function MobileDashboard({ jobs, onStatusChange, onAddJob }: MobileDashboardProps) {
    const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
    const [activeTab, setActiveTab] = useState<'home' | 'jobs' | 'invoices' | 'taxes' | 'map'>('home');

    const selectedJob = jobs.find(j => j.id === selectedJobId);

    const completedCount = jobs.filter(j => j.status === 'Completed').length;
    const totalEarnings = jobs
        .filter(j => j.status === 'Completed')
        .reduce((sum, job) => sum + (job.price || 0), 0);

    const handleJobClick = (job: Job) => {
        if (job.status === 'In Progress' || job.status === 'Scheduled') {
            setSelectedJobId(job.id);
        }
    };

    const handleCompleteJob = () => {
        if (selectedJobId) {
            onStatusChange(selectedJobId, 'Completed');
            setSelectedJobId(null);
        }
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'taxes':
                return <TaxCalculator />;
            case 'invoices':
                return <InvoiceGenerator jobs={jobs} isMobile={true} />;
            case 'jobs':
                return <WeeklyView jobs={jobs} isMobile={true} />;
            case 'map':
                return <JobMap jobs={jobs} isMobile={true} />;
            case 'home':
            default:
                return (
                    <>
                        {/* Stats Row */}
                        <div className="grid grid-cols-3 gap-2 text-center mb-6">
                            <div>
                                <p className="text-2xl font-bold">{jobs.length}</p>
                                <p className="text-xs text-gray-400">Jobs Today</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{completedCount}</p>
                                <p className="text-xs text-gray-400">Completed</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold">£{totalEarnings}</p>
                                <p className="text-xs text-gray-400">Earnings</p>
                            </div>
                        </div>

                        <h3 className="font-bold mb-3">Today&apos;s Jobs</h3>

                        {/* Job List */}
                        <div className="space-y-3">
                            {jobs.map(job => (
                                <div
                                    key={job.id}
                                    onClick={() => handleJobClick(job)}
                                    className={`bg-gray-800 p-3 rounded-lg flex items-center justify-between cursor-pointer transition-all duration-300 ${job.status === 'Completed' ? 'opacity-50' : ''
                                        }`}
                                >
                                    <div>
                                        <p className="font-semibold text-sm">{job.time} - {job.title}</p>
                                        <p className="text-xs text-gray-400">{job.client}, {job.address}</p>
                                    </div>

                                    {job.status === 'In Progress' && (
                                        <span className="text-xs bg-yellow-500 text-yellow-900 px-2 py-1 rounded-full font-semibold">
                                            In Progress
                                        </span>
                                    )}

                                    {job.status === 'Completed' && (
                                        <div className="flex items-center text-green-400">
                                            <CheckCircle className="w-5 h-5 mr-1" />
                                            <span className="text-xs font-bold">Done</span>
                                        </div>
                                    )}
                                    {job.status === 'Scheduled' && (
                                        <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full font-semibold">
                                            Scheduled
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans relative overflow-hidden flex flex-col">
            {/* Header */}
            <header className="p-4 text-center border-b border-gray-700">
                <h2 className="font-bold text-xl">Job Tracker</h2>
                <p className="text-xs text-gray-400">
                    Today: {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
            </header>

            {/* Main Content */}
            <main className="flex-grow p-4 overflow-y-auto">
                {renderContent()}
            </main>

            {/* AI Assistant */}
            {onAddJob && <AIAssistant onAddJob={onAddJob} isMobile={true} />}

            {/* Bottom Navigation */}
            <nav className="flex justify-around items-center p-3 border-t border-gray-700 bg-black/30 backdrop-blur-sm">
                <button
                    onClick={() => setActiveTab('home')}
                    className={`text-center flex flex-col items-center ${activeTab === 'home' ? 'text-[#00cec9]' : 'text-gray-500'}`}
                >
                    <Home className="w-6 h-6" />
                    <span className="text-xs mt-1">Home</span>
                </button>
                <button
                    onClick={() => setActiveTab('jobs')}
                    className={`text-center flex flex-col items-center ${activeTab === 'jobs' ? 'text-[#00cec9]' : 'text-gray-500'}`}
                >
                    <Briefcase className="w-6 h-6" />
                    <span className="text-xs mt-1">Jobs</span>
                </button>
                <button
                    onClick={() => setActiveTab('map')}
                    className={`text-center flex flex-col items-center ${activeTab === 'map' ? 'text-[#00cec9]' : 'text-gray-500'}`}
                >
                    <MapIcon className="w-6 h-6" />
                    <span className="text-xs mt-1">Map</span>
                </button>
                <button
                    onClick={() => setActiveTab('invoices')}
                    className={`text-center flex flex-col items-center ${activeTab === 'invoices' ? 'text-[#00cec9]' : 'text-gray-500'}`}
                >
                    <FileText className="w-6 h-6" />
                    <span className="text-xs mt-1">Invoices</span>
                </button>
                <button
                    onClick={() => setActiveTab('taxes')}
                    className={`text-center flex flex-col items-center ${activeTab === 'taxes' ? 'text-[#00cec9]' : 'text-gray-500'}`}
                >
                    <DollarSign className="w-6 h-6" />
                    <span className="text-xs mt-1">Taxes</span>
                </button>
            </nav>

            {/* Slide-up Job Details Modal */}
            <div
                className={`absolute inset-0 bg-gray-900/95 backdrop-blur-sm text-white p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out z-50 ${selectedJobId ? 'translate-y-0' : 'translate-y-full'
                    }`}
            >
                {selectedJob && (
                    <>
                        <div>
                            <h3 className="text-3xl font-bold">{selectedJob.title}</h3>
                            <p className="text-lg text-[#00cec9]">{selectedJob.client}</p>
                            <p className="text-gray-300 mt-1">{selectedJob.address}</p>

                            <div className="mt-6 border-t border-gray-600 pt-4">
                                <h4 className="font-semibold mb-2">Job Notes:</h4>
                                <p className="text-gray-400">
                                    {selectedJob.notes || 'No notes available for this job.'}
                                </p>
                            </div>
                            <div className="mt-6 border-t border-gray-600 pt-4">
                                <h4 className="font-semibold mb-2">Price:</h4>
                                <p className="text-xl font-bold text-white">
                                    £{selectedJob.price || 0}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <button
                                onClick={handleCompleteJob}
                                className="w-full bg-[#00cec9] text-[#2d3436] py-4 rounded-lg font-bold text-lg hover:bg-[#00b5b0] transition-colors"
                            >
                                Mark as Complete
                            </button>
                            <button
                                onClick={() => setSelectedJobId(null)}
                                className="w-full bg-gray-700 text-white py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                            >
                                Back to Dashboard
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
