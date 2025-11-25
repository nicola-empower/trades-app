import React from 'react';
import { ChevronDown } from 'lucide-react';
import { MOCK_TRADES } from '@/lib/constants';

interface JobFiltersProps {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    selectedTrade: string;
    setSelectedTrade: (trade: string) => void;
}

export default function JobFilters({
    searchTerm,
    setSearchTerm,
    selectedTrade,
    setSelectedTrade
}: JobFiltersProps) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-md flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
                <label htmlFor="search" className="block text-sm font-medium text-gray-700">
                    Search Job/Client
                </label>
                <input
                    id="search"
                    type="text"
                    placeholder="Search by title or client..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-3 border focus:ring-indigo-500 focus:border-indigo-500"
                />
            </div>
            <div className="w-full md:w-56">
                <label htmlFor="tradeFilter" className="block text-sm font-medium text-gray-700">
                    Filter by Trade
                </label>
                <div className="relative">
                    <select
                        id="tradeFilter"
                        value={selectedTrade}
                        onChange={(e) => setSelectedTrade(e.target.value)}
                        className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm p-3 border appearance-none pr-8 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="All">All Trades</option>
                        {MOCK_TRADES.map(trade => (
                            <option key={trade} value={trade}>{trade}</option>
                        ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
            </div>
        </div>
    );
}
