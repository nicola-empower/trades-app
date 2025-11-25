'use client';

import React from 'react';
import { Job } from '@/lib/constants';
import { MapPin } from 'lucide-react';

interface JobMapProps {
    jobs: Job[];
    isMobile?: boolean;
}

export default function JobMap({ jobs, isMobile = false }: JobMapProps) {
    return (
        <div className={`h-full w-full rounded-xl overflow-hidden shadow-lg flex flex-col items-center justify-center p-6 text-center ${isMobile ? 'bg-gray-800 border border-gray-700' : 'bg-gray-100 border border-gray-200'}`}>
            <div className={`p-4 rounded-full mb-4 ${isMobile ? 'bg-gray-700' : 'bg-white'}`}>
                <MapPin className={`w-12 h-12 ${isMobile ? 'text-gray-500' : 'text-gray-400'}`} />
            </div>
            <h3 className={`text-xl font-bold mb-2 ${isMobile ? 'text-white' : 'text-gray-900'}`}>
                Interactive Map Disabled
            </h3>
            <p className={`max-w-md ${isMobile ? 'text-gray-400' : 'text-gray-600'}`}>
                Google Maps integration has been temporarily disabled.
                Your jobs are still listed in the Schedule view.
            </p>
        </div>
    );
}
