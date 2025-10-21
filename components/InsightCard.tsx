import { HealthInsight } from '../types/health';
import { useState } from 'react';

export default function InsightCard({ insight }: { insight: HealthInsight }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    const res = await fetch('/api/submit-insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(insight),
    });

    if (res.ok) {
      setSubmitted(true);
    }

    setLoading(false);
  }

  const riskColor =
    insight.riskScore >= 80
      ? 'text-red-600'
      : insight.riskScore >= 50
      ? 'text-yellow-600'
      : 'text-green-600';

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2">Insight Summary</h2>
        <p className="text-gray-700 mb-4">{insight.summary}</p>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
          <div>
            <span className="font-medium">Risk Score:</span>{' '}
            <span className={`${riskColor} font-semibold`}>{insight.riskScore}/100</span>
          </div>
          <div>
            <span className="font-medium">Flagged:</span>{' '}
            <span className={insight.flagged ? 'text-red-500 font-semibold' : 'text-gray-500'}>
              {insight.flagged ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="col-span-2">
            <span className="font-medium">ICD Suggestions:</span>{' '}
            {insight.icdSuggestions.join(', ')}
          </div>
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={submitted || loading}
        className={`mt-6 px-4 py-2 rounded text-white w-full ${
          submitted ? 'bg-green-500' : loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {submitted ? 'Submitted' : loading ? 'Submitting...' : 'Submit Insight'}
      </button>
    </div>
  );
}