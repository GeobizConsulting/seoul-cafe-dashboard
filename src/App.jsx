import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import StatusSection from './components/Dashboard/StatusSection';
import MapSection from './components/Map/MapSection';
import { analyzeCafeData } from './utils/analytics';
import { LayoutDashboard, Map as MapIcon, Loader2 } from 'lucide-react';
import 'leaflet/dist/leaflet.css'; // Ensure Leaflet CSS is loaded globally

function App() {
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' or 'map'

  useEffect(() => {
    // Try to load static data first
    fetch('/data.geojson')
      .then(res => {
        if (!res.ok) throw new Error('No static data');
        return res.json();
      })
      .then(data => {
        handleDataLoaded(data);
      })
      .catch((err) => {
        console.log('No static data found, waiting for upload');
        setLoading(false);
      });
  }, []);

  const handleDataLoaded = (data) => {
    setLoading(true);
    // Artificial delay for smooth UX or processing time
    setTimeout(() => {
      const result = analyzeCafeData(data);
      setGeoJsonData(data);
      setAnalysis(result);
      setLoading(false);
    }, 500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-500" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-blue-500/30">
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur sticky top-0 z-50">
        <div className={`mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between ${activeTab === 'map' ? 'w-[150%] max-w-none' : 'w-full max-w-7xl'}`}>
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-blue-500 to-purple-600 p-2 rounded-lg">
              <MapIcon size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">서울 카페 분포 분석</h1>
          </div>

          {analysis && (
            <nav className="flex space-x-1 bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`cursor-pointer px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                대시보드
              </button>
              <button
                onClick={() => setActiveTab('map')}
                className={`cursor-pointer px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'map' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                지도 보기
              </button>
            </nav>
          )}
        </div>
      </header>

      <main className={`mx-auto px-4 sm:px-6 lg:px-8 py-8 ${activeTab === 'map' ? 'w-[150%] max-w-none' : 'w-full max-w-7xl'}`}>
        {!geoJsonData ? (
          <div className="max-w-xl mx-auto mt-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">서울 카페 대시보드에 오신 것을 환영합니다</h2>
              <p className="text-slate-400 text-lg">GeoJSON 데이터를 업로드하여 서울시 카페 분포를 시각화해보세요.</p>
            </div>
            <FileUpload onFileUpload={handleDataLoaded} />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">
                {activeTab === 'dashboard' ? '서울 카페 분포 현황' : '서울 카페 분포 지도'}
              </h2>
              <p className="text-slate-400">
                {activeTab === 'dashboard'
                  ? `서울에는 ${analysis.totalCafes.toLocaleString()}개의 카페가 있습니다. 본 페이지는 서울 내 카페 분포 현황을 살펴볼 수 있는 대시보드입니다.`
                  : '서울 모든 카페 위치를 자유롭게 탐색할 수 있는 지도입니다.'}
              </p>
            </div>

            {activeTab === 'dashboard' ? (
              <StatusSection analysis={analysis} />
            ) : (
              <MapSection geoJson={geoJsonData} />
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
