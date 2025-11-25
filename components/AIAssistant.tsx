'use client';

import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Sparkles, Send, X, Loader2 } from 'lucide-react';
import { Job } from '@/lib/constants';

interface AIAssistantProps {
    onAddJob: (job: Omit<Job, 'id' | 'status'>) => void;
    isMobile?: boolean;
}

export default function AIAssistant({ onAddJob, isMobile = false }: AIAssistantProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setIsLoading(true);
        setError('');

        try {
            const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
            if (!apiKey) {
                throw new Error('Gemini API Key not found');
            }

            const genAI = new GoogleGenerativeAI(apiKey);
            // Using gemini-2.5-flash as requested
            const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

            const systemPrompt = `
        You are a helpful assistant for a tradesperson. 
        Extract job details from the user's request and return a JSON object matching this structure:
        {
          "title": "string (short summary)",
          "client": "string (name)",
          "address": "string (full address, default to 'Glasgow' if city missing)",
          "time": "string (HH:MM format)",
          "duration": number (minutes, default 60),
          "trade": "string (Plumber, Electrician, HVAC Tech, or Delivery Driver)",
          "price": number (estimated price, optional),
          "notes": "string (any extra details)",
          "date": "string (YYYY-MM-DD, calculate based on 'today', 'tomorrow', 'next tuesday' etc. relative to ${new Date().toISOString().split('T')[0]})",
          "location": { "lat": number, "lng": number } (approximate coordinates for the address, default to Glasgow center 55.8642, -4.2518 if unknown)
        }
        Return ONLY the JSON. Do not include markdown formatting like \`\`\`json.
      `;

            const result = await model.generateContent(`${systemPrompt}\n\nUser Request: ${prompt}`);
            const response = result.response;
            const text = response.text();

            // Clean up potential markdown formatting
            const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();

            const jobData = JSON.parse(cleanedText);

            onAddJob(jobData);
            setPrompt('');
            setIsOpen(false);
        } catch (err: any) {
            console.error('AI Error Details:', err);
            const errorMessage = err.message || err.toString();
            setError(`Error: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {/* Floating Action Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed z-50 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 ${isMobile
                    ? 'bottom-20 right-4 w-14 h-14 bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bottom-8 right-8 w-16 h-16 bg-indigo-600 text-white'
                    }`}
            >
                <Sparkles className={isMobile ? 'w-6 h-6' : 'w-8 h-8'} />
            </button>

            {/* Modal */}
            {isOpen && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className={`w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden ${isMobile ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>

                        {/* Header */}
                        <div className={`p-4 flex justify-between items-center border-b ${isMobile ? 'border-gray-700 bg-gray-800' : 'border-gray-100 bg-gray-50'}`}>
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-purple-500" />
                                <h3 className="font-bold text-lg">AI Assistant</h3>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            <p className={`mb-4 text-sm ${isMobile ? 'text-gray-400' : 'text-gray-500'}`}>
                                Tell me what to book. For example: <br />
                                <span className="italic">"Book a boiler service for John Smith at 123 Main St tomorrow at 2pm."</span>
                            </p>

                            <form onSubmit={handleSubmit}>
                                <textarea
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="Type your request here..."
                                    className={`w-full h-32 p-4 rounded-xl resize-none focus:ring-2 focus:outline-none ${isMobile
                                        ? 'bg-gray-800 border-gray-700 text-white focus:ring-purple-500'
                                        : 'bg-gray-50 border-gray-200 text-gray-900 focus:ring-indigo-500'
                                        }`}
                                    autoFocus
                                />

                                {error && (
                                    <p className="text-red-500 text-sm mt-2">{error}</p>
                                )}

                                <div className="mt-4 flex justify-end">
                                    <button
                                        type="submit"
                                        disabled={isLoading || !prompt.trim()}
                                        className={`px-6 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all ${isLoading
                                            ? 'opacity-70 cursor-not-allowed'
                                            : isMobile
                                                ? 'bg-purple-600 hover:bg-purple-700 text-white'
                                                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                            }`}
                                    >
                                        {isLoading ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <Send className="w-4 h-4" />
                                                Process
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
