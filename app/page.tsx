'use client';

import { useState } from 'react';

const ACCENT = 'text-lime-400';
const ACCENT_BG = 'bg-lime-500';

export default function BiodiversityGainPage() {
  const [form, setForm] = useState({
    projectType: 'Residential Development',
    habitatType: 'Grassland',
    areaSize: '25',
    baselineHabitat: 'Modified Grassland - Poor Condition',
    proposedHabitat: 'Native Wildflower Meadow - Good Condition',
    speciesOfConcern: 'Barn Owl, Skylark, Hare',
    ecologicalConnectivity: 'Moderate - some hedgerow connections',
    mitigationHierarchy: 'Avoid, Minimize, Restore/Offset',
    biodiversityMetric: 'UK Biodiversity Metric 4.0',
    description: '',
  });
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className={`inline-flex items-center gap-2 ${ACCENT} text-sm font-medium mb-4 uppercase tracking-widest`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Environmental AI Suite
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className={ACCENT}>Biodiversity Net Gain</span> Calculator
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            AI-powered Biodiversity Net Gain calculations using UK Biodiversity Metric methodology, habitat enhancement strategies, and compliance reporting.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-2xl p-6">
            <h2 className={`text-xl font-semibold ${ACCENT} mb-6`}>Project Parameters</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Project Type</label>
                  <select name="projectType" value={form.projectType} onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50">
                    <option>Residential Development</option><option>Commercial Development</option>
                    <option>Infrastructure/Road</option><option>Solar Farm</option>
                    <option>Agricultural Change</option><option>Mining/Quarrying</option>
                    <option>Forestry/ Woodland Creation</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Area Size (hectares)</label>
                  <input name="areaSize" type="number" value={form.areaSize} onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Habitat Type</label>
                  <select name="habitatType" value={form.habitatType} onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50">
                    <option>Grassland</option><option>Woodland</option><option>Wetland</option>
                    <option>Heathland</option><option>Arable</option><option>Hedgerow</option>
                    <option>River/Stream</option><option>Coastal</option><option>Urban/Garden</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Biodiversity Metric</label>
                  <select name="biodiversityMetric" value={form.biodiversityMetric} onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50">
                    <option>UK Biodiversity Metric 4.0</option><option>UK Biodiversity Metric 3.1</option>
                    <option>Scottish Biodiversity Metric</option><option>DEFRA CIEEM Statutory Metric</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Baseline Habitat Condition</label>
                <select name="baselineHabitat" value={form.baselineHabitat} onChange={handleChange}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50">
                  <option>Modified Grassland - Poor Condition</option><option>Semi-Improved Grassland - Moderate</option>
                  <option>Native Grassland - Good Condition</option><option>Native Hedgerow - Good</option>
                  <option>Plantation Woodland - Poor</option><option>Ancient Woodland</option>
                  <option>Lowland Fen - Good</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Proposed Post-Development Habitat</label>
                <input name="proposedHabitat" type="text" value={form.proposedHabitat} onChange={handleChange}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-lime-500/50" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Species of Concern</label>
                <input name="speciesOfConcern" type="text" value={form.speciesOfConcern} onChange={handleChange}
                  placeholder="e.g. Great Crested Newts, Bats, breeding birds"
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-lime-500/50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Ecological Connectivity</label>
                  <select name="ecologicalConnectivity" value={form.ecologicalConnectivity} onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50">
                    <option>Low - fragmented landscape</option><option>Moderate - some hedgerow connections</option>
                    <option>High - connected ecological network</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Mitigation Hierarchy</label>
                  <select name="mitigationHierarchy" value={form.mitigationHierarchy} onChange={handleChange}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-lime-500/50">
                    <option>Avoid, Minimize, Restore/Offset</option><option>Avoid & Minimize only</option>
                    <option>All three tiers fully applied</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Additional Notes</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                  placeholder="Existing ecological surveys, designated sites nearby, soil type, water features..."
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-lime-500/50 resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className={`w-full ${ACCENT_BG} hover:bg-lime-600 disabled:opacity-50 disabled:cursor-not-allowed text-gray-900 font-semibold py-3 rounded-xl transition-all shadow-lg shadow-lime-500/20`}>
                {loading ? 'Calculating Biodiversity Net Gain...' : 'Calculate Biodiversity Net Gain'}
              </button>
            </form>
          </div>

          <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-2xl p-6">
            <h2 className={`text-xl font-semibold ${ACCENT} mb-6`}>BNG Report & Enhancement Plan</h2>
            {error && (
              <div className="bg-red-900/30 border border-red-700/50 rounded-xl p-4 text-red-300 text-sm">
                {error}
              </div>
            )}
            {loading && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <div className="w-12 h-12 border-4 border-lime-500/30 border-t-lime-500 rounded-full animate-spin mb-4" />
                <p>Calculating habitat units and biodiversity value...</p>
              </div>
            )}
            {!loading && !result && !error && (
              <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                <svg className="w-16 h-16 mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                <p className="text-center">Enter your project parameters to calculate Biodiversity Net Gain and generate an enhancement strategy.</p>
              </div>
            )}
            {result && (
              <div className="prose prose-invert prose-sm max-w-none">
                <div className="bg-gray-900/80 rounded-xl p-5 text-gray-300 text-sm leading-relaxed whitespace-pre-wrap overflow-auto max-h-[600px]">
                  {result}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600 text-xs">
          Powered by DeepSeek AI · Next.js 16 · Tailwind CSS
        </div>
      </div>
    </div>
  );
}
