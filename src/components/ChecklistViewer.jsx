import React from 'react';

const ChecklistViewer = ({ items }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden h-full flex flex-col">
      <div className="px-4 py-3 bg-slate-800 border-b border-slate-700">
        <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
          Defensive Checklist
        </h3>
      </div>
      <div className="p-4 overflow-auto flex-1 custom-scrollbar">
        {items.length === 0 ? (
          <p className="text-slate-500 text-sm italic">No specific risks detected.</p>
        ) : (
          <ul className="space-y-3">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="flex-shrink-0 mt-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ChecklistViewer;
