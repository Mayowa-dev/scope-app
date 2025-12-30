import React, { useReducer, useState } from 'react';
import { scopeReducer, initialState, ACTIONS } from './reducer/scopeReducer';
// Added downloadFile to the imports
import { analyzeResponse, downloadFile } from './utils/analyzer';

import JsonInput from './components/JsonInput';
import CodeBlock from './components/CodeBlock';
import ChecklistViewer from './components/ChecklistViewer';
import ErrorBanner from './components/ErrorBanner';

function App() {
  const [state, dispatch] = useReducer(scopeReducer, initialState);
  const [activeTab, setActiveTab] = useState('ts'); // 'ts' | 'zod' | 'mock'

  const handleAnalyze = () => {
    if (!state.input) return;
    const result = analyzeResponse(state.input);
    dispatch({ type: ACTIONS.ANALYZE, payload: result });
  };

  const handleReset = () => {
    dispatch({ type: ACTIONS.RESET });
    setActiveTab('ts');
  };

  // --- NEW: Download Handler ---
  const handleDownload = () => {
    let content, fileName, type;

    if (activeTab === 'ts') {
      content = state.contract;
      fileName = 'contract.ts';
      type = 'text/typescript';
    } else if (activeTab === 'zod') {
      content = state.zod;
      fileName = 'schema.js';
      type = 'text/javascript';
    } else {
      content = state.mockData;
      fileName = 'mock-data.json';
      type = 'application/json';
    }

    downloadFile(content, fileName, type);
  };

  const TabButton = ({ id, label }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
        activeTab === id
          ? 'bg-slate-700 text-white shadow-sm'
          : 'text-slate-400 hover:text-slate-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-mono font-bold text-white shadow-indigo-500/20 shadow-lg">
              S
            </div>
            <h1 className="font-bold tracking-tight text-lg">
              SCOPE <span className="text-slate-600 font-normal text-sm ml-2">v1.2</span>
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {state.status === 'SUCCESS' && (
              <>
                {/* --- NEW: Download Button --- */}
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 rounded-md text-xs font-bold transition-all"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Export {activeTab.toUpperCase()}
                </button>

                <button
                  onClick={handleReset}
                  className="text-sm text-slate-400 hover:text-white hover:underline decoration-indigo-500 underline-offset-4 transition-all"
                >
                  Analyze New Response
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8 lg:h-[calc(100vh-64px)]">
        {state.status === 'ERROR' && <ErrorBanner message={state.error} />}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full pb-8">
          {/* Left Column: Input */}
          <div className="h-full min-h-[200px] sm:min-h-[300px] lg:min-h-[400px] flex flex-col">
            <JsonInput
              value={state.input}
              onChange={(val) => dispatch({ type: ACTIONS.SET_INPUT, payload: val })}
              onAnalyze={handleAnalyze}
            />
          </div>

          {/* Right Column: Output */}
          <div className="h-full min-h-[200px] sm:min-h-[300px] lg:min-h-[400px] flex flex-col gap-4">
            {state.status === 'IDLE' || state.status === 'ERROR' ? (
              <div className="flex-1 border border-slate-800 border-dashed rounded-lg flex flex-col items-center justify-center text-slate-600 p-8 text-center bg-slate-900/20">
                <svg className="w-12 h-12 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <p className="text-lg font-medium">Ready to Analyze</p>
                <p className="text-sm max-w-xs mt-2">
                  Paste a JSON response to generate frontend contracts, runtime schemas, and mock data.
                </p>
              </div>
            ) : (
              <>
                {/* Tabs */}
                <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 w-fit">
                  <TabButton id="ts" label="TypeScript" />
                  <TabButton id="zod" label="Zod Schema" />
                  <TabButton id="mock" label="Mock Data" />
                </div>

                <div className="flex-1 min-h-0">
                  {activeTab === 'ts' && <CodeBlock code={state.contract} label="TypeScript Interface" />}
                  {activeTab === 'zod' && <CodeBlock code={state.zod} label="Zod Schema" />}
                  {activeTab === 'mock' && <CodeBlock code={state.mockData} label="JSON Mock Data" />}
                </div>

                <div className="flex-1 min-h-0">
                  <ChecklistViewer items={state.checklist} />
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;