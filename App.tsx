
import React, { useState, useEffect, useCallback } from 'react';
import type { SearchMode, BusinessInfo, UserLocation, GroundingSource } from './types';
import { fetchBusinessData, performAdvancedAnalysis } from './services/geminiService';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import ResultsDisplay from './components/ResultsDisplay';
import { DownloadIcon } from './components/Icons';

const App: React.FC = () => {
  const [mode, setMode] = useState<SearchMode>('maps');
  const [query, setQuery] = useState<string>('restaurants in new york city');
  const [results, setResults] = useState<BusinessInfo[]>([]);
  const [analysisResult, setAnalysisResult] = useState<string>('');
  const [groundingSources, setGroundingSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationError(null);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setLocationError("Could not get your location. Please enable location services. Using a default location.");
        // Fallback location
        setUserLocation({ latitude: 37.7749, longitude: -122.4194 }); 
      }
    );
  }, []);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) {
      setError("Please enter a search query.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setResults([]);
    setAnalysisResult('');
    setGroundingSources([]);

    try {
      if (mode === 'maps') {
        if (!userLocation) {
          setError("User location is not available yet. Please wait or enable location services.");
          setIsLoading(false);
          return;
        }
        const { businesses, sources } = await fetchBusinessData(query, userLocation);
        setResults(businesses);
        setGroundingSources(sources);
      } else {
        const analysis = await performAdvancedAnalysis(query);
        setAnalysisResult(analysis);
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [query, mode, userLocation]);

  const handleExportToCsv = () => {
    if (results.length === 0) return;

    const headers = ["Name", "Phone"];
    const rows = results.map(r => `"${r.name.replace(/"/g, '""')}", "${r.phone.replace(/"/g, '""')}"`);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    const fileName = query.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    link.setAttribute("download", `${fileName}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
      <Header />
      {locationError && (
          <div className="bg-yellow-500/20 text-yellow-300 text-center p-2 text-sm">
              {locationError}
          </div>
      )}
      <main className="flex-grow container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <SearchForm 
            mode={mode}
            setMode={setMode}
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-2 bg-slate-800/50 rounded-lg p-6 shadow-2xl backdrop-blur-sm border border-slate-700">
           <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-indigo-400">Results</h2>
              {mode === 'maps' && results.length > 0 && (
                <button
                  onClick={handleExportToCsv}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
                  disabled={isLoading}
                >
                  <DownloadIcon />
                  Export CSV
                </button>
              )}
          </div>
          <ResultsDisplay
            isLoading={isLoading}
            error={error}
            results={results}
            analysisResult={analysisResult}
            groundingSources={groundingSources}
            mode={mode}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
