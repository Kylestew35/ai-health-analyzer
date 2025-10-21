import { useEffect, useState } from 'react';
import InsightCard from '../components/InsightCard';
import Layout from '../components/Layout';
import { HospitalUtilization, HealthInsight } from '../types/health';

export default function Home() {
  const [rawData, setRawData] = useState<HospitalUtilization[]>([]);
  const [insights, setInsights] = useState<HealthInsight[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFlaggedOnly, setShowFlaggedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  useEffect(() => {
    async function fetchData() {
      const res = await fetch('/api/fetch-health-data');
      const data = await res.json();
      setRawData(data.slice(0, 5)); // Limit to 5 entries for demo
    }
    fetchData();
  }, []);

  async function analyzeAll() {
    setLoading(true);
    const results: HealthInsight[] = [];

    for (const entry of rawData) {
      const res = await fetch('/api/analyze-health-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry),
      });
      const insight = await res.json();
      results.push(insight);
    }

    setInsights(results);
    setLoading(false);
  }

  const filteredInsights = insights
    .filter(insight => (showFlaggedOnly ? insight.flagged : true))
    .sort((a, b) =>
      sortOrder === 'asc' ? a.riskScore - b.riskScore : b.riskScore - a.riskScore
    );

  return (
    <Layout>
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Analysis Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-6">
          <h1 className="text-2xl font-bold text-blue-700 mb-2">AI-Powered Healthcare Insights</h1>
          <p className="text-gray-600 mb-4">
            Analyze hospital utilization data using OpenAI and generate clinical summaries.
          </p>

          <button
            onClick={analyzeAll}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? 'Analyzing...' : 'Run AI Analysis'}
          </button>
        </div>

        {/* Filter & Sort Section */}
        {insights.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Filter & Sort</h2>
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={showFlaggedOnly}
                  onChange={() => setShowFlaggedOnly(!showFlaggedOnly)}
                  className="form-checkbox"
                />
                Show flagged only
              </label>
            <hr className="my-6 border-gray-300" />
              <label className="flex items-center gap-2">
                Sort by risk score:
                <select
                  value={sortOrder}
                  onChange={e => setSortOrder(e.target.value as 'asc' | 'desc')}
                  className="border rounded px-2 py-1"
                >
                  <option value="desc">High → Low</option>
                  <option value="asc">Low → High</option>
                </select>
              </label>
            </div>
          </div>
        )}

        {/* Insights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInsights.map((insight, idx) => (
            <InsightCard key={idx} insight={insight} />
          ))}
        </div>
      </main>
    </Layout>
  );
}