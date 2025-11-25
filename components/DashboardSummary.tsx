import React from 'react';
import { Job } from '@/lib/constants';

interface DashboardSummaryProps {
    jobs: Job[];
}

export default function DashboardSummary({ jobs }: DashboardSummaryProps) {
    const totalJobs = jobs.length;
    const completedJobs = jobs.filter(j => j.status === 'Completed').length;
    const scheduledJobs = jobs.filter(j => j.status === 'Scheduled').length;
    const progressJobs = jobs.filter(j => j.status === 'In Progress').length;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white p-5 rounded-xl shadow-md border-b-4 border-indigo-500">
                <p className="text-sm text-gray-500">Total Jobs</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalJobs}</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-md border-b-4 border-green-500">
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{completedJobs}</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-md border-b-4 border-blue-500">
                <p className="text-sm text-gray-500">Scheduled</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{scheduledJobs}</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-md border-b-4 border-yellow-500">
                <p className="text-sm text-gray-500">In Progress</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{progressJobs}</p>
            </div>
        </div>
    );
}
