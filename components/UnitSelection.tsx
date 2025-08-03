import React from 'react';
import { Unit } from '../types';
import CourseProgress from './CourseProgress';

interface UnitSelectionProps {
  units: Unit[];
  onSelectUnit: (unitId: string) => void;
  onSelectEquations: () => void;
  onSelectExamSuccess: () => void;
  overallProgress: number;
  unitProgress: Record<string, number>;
}

const UnitSelection: React.FC<UnitSelectionProps> = ({ units, onSelectUnit, onSelectEquations, onSelectExamSuccess, overallProgress, unitProgress }) => {
  return (
    <div className="p-4 md:p-8 w-full max-w-7xl mx-auto animate-fade-in">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-brand-text">AP Biology Study Hub</h1>
        <p className="text-md md:text-lg text-slate-600 mt-2 font-sans">Your central hub for tracking progress, reviewing key concepts, and preparing for the exam.</p>
      </header>

      <div className="mb-10">
        <CourseProgress overallProgress={overallProgress} unitProgress={unitProgress} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {units.map(unit => (
          <button
            key={unit.id}
            onClick={() => onSelectUnit(unit.id)}
            className="p-6 rounded-xl text-left text-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-100"
            style={{
                backgroundColor: unit.color,
                boxShadow: `0 10px 25px -5px ${unit.color}50, 0 8px 10px -6px ${unit.color}40`,
                '--tw-ring-color': unit.color,
            } as React.CSSProperties}
          >
            <h2 className="text-2xl font-display font-bold mb-2 text-white">{unit.name}</h2>
            <div className="space-y-1 font-sans">
                <p className="text-sm text-white/90"><strong>{unit.examWeighting}</strong> Exam Weighting</p>
                <p className="text-sm text-white/70">~{unit.classPeriods} Class Periods</p>
            </div>
          </button>
        ))}
         <button
            key="equations-guide"
            onClick={onSelectEquations}
            className="p-6 rounded-xl text-left bg-brand-teal text-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 hover:bg-brand-teal-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-teal"
          >
            <h2 className="text-2xl font-display font-bold mb-2 text-white">Equations Guide</h2>
            <div className="space-y-1 font-sans">
                <p className="text-sm text-white/90"><strong>Quick Reference</strong></p>
                <p className="text-sm text-white/70">All formulas in one place</p>
            </div>
          </button>
        <button
            key="exam-success-guide"
            onClick={onSelectExamSuccess}
            className="p-6 rounded-xl text-left bg-brand-blue text-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 hover:brightness-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue"
          >
            <h2 className="text-2xl font-display font-bold mb-2 text-white">Exam Success Guide</h2>
            <div className="space-y-1 font-sans">
                <p className="text-sm text-white/90"><strong>Strategies & Tips</strong></p>
                <p className="text-sm text-white/70">Ace the exam with proven advice</p>
            </div>
          </button>
      </div>
    </div>
  );
};

export default UnitSelection;