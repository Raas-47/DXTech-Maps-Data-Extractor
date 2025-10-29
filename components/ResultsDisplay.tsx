
import React from 'react';
import type { BusinessInfo, GroundingSource, SearchMode } from '../types';
import { ExternalLinkIcon } from './Icons';

interface ResultsDisplayProps {
  isLoading: boolean;
  error: string | null;
  results: BusinessInfo[];
  analysisResult: string;
  groundingSources: GroundingSource[];
  mode: SearchMode;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ isLoading, error, results, analysisResult, groundingSources, mode }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400">
        <svg className="animate-spin h-10 w-10 text-indigo-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-lg font-semibold">Contacting DX.Tech...</p>
        <p className="text-sm">This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-center bg-red-500/10 border border-red-500/30 rounded-lg p-6">
        <div>
          <h3 className="text-xl font-bold text-red-400 mb-2">An Error Occurred</h3>
          <p className="text-red-300">{error}</p>
        </div>
      </div>
    );
  }

  if (mode === 'maps' && results.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-slate-500 text-center">
        <p>Your search results will appear here.</p>
      </div>
    );
  }
  
  if (mode === 'thinking' && !analysisResult) {
      return (
        <div className="flex items-center justify-center h-full text-slate-500 text-center">
          <p>Your analysis will appear here.</p>
        </div>
      );
  }

  return (
    <div className="space-y-6">
      {mode === 'maps' && (
        <>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700">
              <thead className="bg-slate-800">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Business Name</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Phone Number</th>
                </tr>
              </thead>
              <tbody className="bg-slate-900/50 divide-y divide-slate-700">
                {results.map((result, index) => (
                  <tr key={index} className="hover:bg-slate-800 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-200">{result.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300 font-mono">{result.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {groundingSources.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-slate-300 mb-2">Sources</h4>
              <ul className="space-y-2">
                {groundingSources.map((source, index) => (
                  <li key={index}>
                    <a
                      href={source.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:text-indigo-300 hover:underline inline-flex items-center gap-1 text-sm"
                    >
                      {source.title} <ExternalLinkIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {mode === 'thinking' && analysisResult && (
         <div className="prose prose-invert prose-slate max-w-none prose-p:text-slate-300 prose-headings:text-slate-200 prose-strong:text-slate-100">
           <p style={{ whiteSpace: 'pre-wrap' }}>{analysisResult}</p>
         </div>
      )}
    </div>
  );
};

export default ResultsDisplay;
