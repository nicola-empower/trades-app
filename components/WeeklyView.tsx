'use client';

import React from 'react';
import { Job } from '@/lib/constants';
import { Calendar, MapPin, Clock } from 'lucide-react';

interface WeeklyViewProps {
    jobs: Job[];
    isMobile?: boolean;
}

export default function WeeklyView({ jobs, isMobile = false }: WeeklyViewProps) {
    // Group jobs by date
    const groupedJobs = jobs.reduce((acc, job) => {
        const date = job.date;
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push(job);
        return acc;
    }, {} as Record<string, Job[]>);

    // Sort dates
    const sortedDates = Object.keys(groupedJobs).sort();

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-GB', options);
    };

    const containerClass = isMobile ? 'text-white' : 'text-gray-800';
    const cardClass = isMobile ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200 shadow-sm';
    const textClass = isMobile ? 'text-gray-300' : 'text-gray-600';
    const headerClass = isMobile ? 'text-[#00cec9]' : 'text-indigo-600';

    return (
        <div className={`space-y-6 ${containerClass}`}>
            <h2 className={`text-2xl font-bold mb-4 ${isMobile ? 'text-white' : 'text-gray-900'}`}>
                Weekly Schedule
            </h2>

            {sortedDates.length === 0 ? (
                <p className="text-gray-500 italic">No upcoming jobs scheduled.</p>
            ) : (
                sortedDates.map(date => (
                    <div key={date} className="space-y-3">
                        <h3 className={`text-lg font-semibold flex items-center ${headerClass}`}>
                            <Calendar className="w-5 h-5 mr-2" />
                            {formatDate(date)}
                        </h3>

                        <div className="space-y-3 pl-4 border-l-2 border-gray-700/30">
                            {groupedJobs[date].sort((a, b) => a.time.localeCompare(b.time)).map(job => (
                                <div key={job.id} className={`p-4 rounded-lg border ${cardClass}`}>
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className={`font-bold ${isMobile ? 'text-white' : 'text-gray-900'}`}>
                                                {job.title}
                                            </h4>
                                            <p className={`text-sm ${textClass} mt-1`}>{job.client}</p>
                                        </div>
                                        <span className={`text-xs font-mono px-2 py-1 rounded ${isMobile ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                                            {job.time}
                                        </span>
                                    </div>

                                    <div className={`mt-3 flex items-center text-xs ${textClass}`}>
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {job.address}
                                    </div>
                                    <div className={`mt-1 flex items-center text-xs ${textClass}`}>
                                        <Clock className="w-3 h-3 mr-1" />
                                        {job.duration} mins
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
