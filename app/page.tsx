'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

const accent = 'rose';

export default function ChronicIllnessPlanPage() {
  const [condition, setCondition] = useState('');
  const [severity, setSeverity] = useState('Moderate');
  const [duration, setDuration] = useState('');
  const [medications, setMedications] = useState('');
  const [goals, setGoals] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const accentColors: Record<string, string> = {
    rose: 'border-rose-500 focus:ring-rose-500',
    sky: 'border-sky-500 focus:ring-sky-500',
    green: 'border-green-500 focus:ring-green-500',
    amber: 'border-amber-500 focus:ring-amber-500',
    indigo: 'border-indigo-500 focus:ring-indigo-500',
    purple: 'border-purple-500 focus:ring-purple-500',
    teal: 'border-teal-500 focus:ring-teal-500',
    red: 'border-red-500 focus:ring-red-500',
    blue: 'border-blue-500 focus:ring-blue-500',
    fuchsia: 'border-fuchsia-500 focus:ring-fuchsia-500',
  };

  const accentText: Record<string, string> = {
    rose: 'text-rose-400',
    sky: 'text-sky-400',
    green: 'text-green-400',
    amber: 'text-amber-400',
    indigo: 'text-indigo-400',
    purple: 'text-purple-400',
    teal: 'text-teal-400',
    red: 'text-red-400',
    blue: 'text-blue-400',
    fuchsia: 'text-fuchsia-400',
  };

  const accentBg: Record<string, string> = {
    rose: 'bg-rose-500',
    sky: 'bg-sky-500',
    green: 'bg-green-500',
    amber: 'bg-amber-500',
    indigo: 'bg-indigo-500',
    purple: 'bg-purple-500',
    teal: 'bg-teal-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
    fuchsia: 'bg-fuchsia-500',
  };

  const handleGenerate = async () => {
    if (!condition.trim()) {
      setError('Please enter your chronic condition.');
      return;
    }
    setError('');
    setLoading(true);
    setOutput('');

    const prompt = `Create a comprehensive chronic illness management plan for someone with the following profile:

- Chronic Condition: ${condition}
- Severity: ${severity}
- Duration of condition: ${duration || 'Not specified'}
- Current medications: ${medications || 'Not specified'}
- Personal goals: ${goals || 'Not specified'}

Please create a detailed management plan covering: daily management strategies, symptom tracking methods, medication management tips, lifestyle modifications (diet, exercise, sleep), emotional and mental health support, warning signs requiring medical attention, healthcare team coordination, and realistic goal-setting for the next 30-60-90 days.`;

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.content);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className={`inline-block px-4 py-1.5 rounded-full ${accentBg[accent]} bg-opacity-20 border border-${accent}-500/30 mb-4`}>
            <span className={`text-sm font-medium ${accentText[accent]}`}>AI-Powered Generator</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">Chronic Illness Management Plan</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Build a personalized, evidence-informed chronic illness management strategy tailored to your specific condition, severity, and lifestyle goals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 space-y-5">
            <h2 className={`text-lg font-semibold ${accentText[accent]} border-b border-gray-700 pb-2`}>
              Your Health Profile
            </h2>

            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Chronic Condition *</label>
              <input
                type="text"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                placeholder="e.g., Type 2 Diabetes, Rheumatoid Arthritis, MS"
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${accentColors[accent]} transition`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Severity Level</label>
                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${accentColors[accent]} transition`}
                >
                  <option>Mild</option>
                  <option>Moderate</option>
                  <option>Severe</option>
                  <option>Very Severe</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Duration</label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 ${accentColors[accent]} transition`}
                >
                  <option value="">Select...</option>
                  <option>Recently diagnosed (&lt;1 year)</option>
                  <option>1–5 years</option>
                  <option>5–10 years</option>
                  <option>10+ years</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Current Medications</label>
              <textarea
                value={medications}
                onChange={(e) => setMedications(e.target.value)}
                placeholder="List current medications, dosages, and frequency..."
                rows={3}
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${accentColors[accent]} transition resize-none`}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Personal Health Goals</label>
              <textarea
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="What do you want to achieve? (e.g., reduce flare-ups, improve energy, reduce medication dependence)..."
                rows={3}
                className={`w-full bg-gray-900/60 border border-gray-600 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${accentColors[accent]} transition resize-none`}
              />
            </div>

            {error && (
              <div className="bg-red-900/30 border border-red-700/50 rounded-xl px-4 py-3 text-red-300 text-sm">
                {error}
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all duration-200 ${
                loading
                  ? 'bg-gray-700 cursor-not-allowed'
                  : `${accentBg[accent]} hover:opacity-90 hover:scale-[1.01] active:scale-[0.99]`
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating your plan...
                </span>
              ) : (
                '✨ Generate Management Plan'
              )}
            </button>
          </div>

          {/* Output Panel */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 flex flex-col">
            <h2 className={`text-lg font-semibold ${accentText[accent]} border-b border-gray-700 pb-2 mb-4`}>
              Your Personalized Plan
            </h2>
            <div className="flex-1 overflow-auto">
              {output ? (
                <div className="prose prose-invert prose-sm max-w-none text-gray-200">
                  <ReactMarkdown>{output}</ReactMarkdown>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <svg className="w-16 h-16 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-center text-sm">Your personalized chronic illness<br />management plan will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
