import React from 'react';
import { EquationGroup } from '../types';

interface EquationsGuideProps {
  equationGroups: EquationGroup[];
}

const EquationsGuide: React.FC<EquationsGuideProps> = ({ equationGroups }) => {
  return (
    <div className="animate-fade-in bg-white text-brand-text rounded-xl shadow-lg p-4 md:p-6">
       <header className="mb-6">
        <h1 className="text-4xl font-display font-extrabold mb-1 text-brand-text">AP Biology Equations Guide</h1>
        <p className="text-lg text-slate-600 font-sans">A comprehensive list of formulas for the AP Exam.</p>
      </header>
      <div className="space-y-12">
        {equationGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-xl font-display font-bold text-brand-text mb-4 border-b-2 border-slate-200 pb-2">{group.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.equations.map((eq, index) => (
                <div key={index} className="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col hover:shadow-lg transition-shadow duration-300">
                  <h4 className="text-lg font-display font-bold text-brand-teal mb-2">{eq.name}</h4>
                  <div className="bg-slate-100 p-4 rounded-lg text-center my-4">
                    <p className="text-xl md:text-2xl font-mono text-brand-text tracking-wider">
                      {eq.formula}
                    </p>
                  </div>
                  <p className="text-sm text-brand-text/90 mb-3 flex-grow font-sans">{eq.description}</p>
                  <p className="text-xs text-slate-700 font-mono bg-slate-200 p-3 rounded-md mt-auto">{eq.variables}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EquationsGuide;