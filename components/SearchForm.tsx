
import React from 'react';
import type { SearchMode } from '../types';
import { MapIcon, BrainCircuitIcon, SearchIcon } from './Icons';

interface SearchFormProps {
  mode: SearchMode;
  setMode: (mode: SearchMode) => void;
  query: string;
  setQuery: (query: string) => void;
  onSearch: () => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ mode, setMode, query, setQuery, onSearch, isLoading }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onSearch();
    }
  };

  return (
    <div className="bg-slate-800/50 p-6 rounded-lg shadow-2xl border border-slate-700 flex flex-col gap-6 sticky top-24">
      <div>
        <label className="text-sm font-semibold text-slate-400 mb-2 block">Search Mode</label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setMode('maps')}
            className={`flex items-center justify-center gap-2 p-3 rounded-md text-sm font-semibold transition-all duration-200 ${
              mode === 'maps' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            <MapIcon />
            Maps Search
          </button>
          <button
            onClick={() => setMode('thinking')}
            className={`flex items-center justify-center gap-2 p-3 rounded-md text-sm font-semibold transition-all duration-200 ${
              mode === 'thinking' ? 'bg-purple-600 text-white shadow-lg' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
            }`}
          >
            <BrainCircuitIcon />
            Advanced Analysis
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="search-query" className="text-sm font-semibold text-slate-400 mb-2 block">
          {mode === 'maps' ? 'Enter business type and location...' : 'Enter your complex query...'}
        </label>
        <textarea
          id="search-query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            mode === 'maps'
              ? 'e.g., restaurants in New York City'
              : 'e.g., Based on the previous search, categorize the businesses and suggest the best one for a large group.'
          }
          className="w-full h-32 p-3 bg-slate-700/50 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-none"
          disabled={isLoading}
        />
      </div>

      <button
        onClick={onSearch}
        disabled={isLoading || !query.trim()}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 shadow-lg"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Processing...
          </>
        ) : (
          <>
            <SearchIcon />
            Search
          </>
        )}
      </button>
    </div>
  );
};

export default SearchForm;
