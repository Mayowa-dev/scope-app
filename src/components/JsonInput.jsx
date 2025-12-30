import React from 'react';

const JsonInput = ({ value, onChange, onAnalyze }) => {
  return (
    <div className="flex flex-col gap-2 h-full">
      <div className="flex justify-between items-center">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Raw API Response
        </label>
        <span className="text-xs text-slate-500">Paste JSON below</span>
      </div>
      <textarea
        className="flex-1 w-full bg-slate-900 border border-slate-700 rounded-md p-4 font-mono text-sm text-slate-300 resize-none focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
        placeholder='{ "id": 123, "data": ... }'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck="false"
      />
      <button
        onClick={onAnalyze}
        disabled={!value.trim()}
        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-800 disabled:text-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-md transition-colors shadow-lg"
      >
        Analyze Structure
      </button>
    </div>
  );
};

export default JsonInput;
