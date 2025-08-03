import React from 'react';
import { Unit as UnitType, StudentProgress, ICanStatement, ProgressStatus } from '../types';
import Topic from './Topic';
import ProgressBar from './ProgressBar';

interface UnitViewProps {
  unit: UnitType;
  studentProgress: Record<string, ProgressStatus>;
  onStatusChange: (conceptId: string, status: ProgressStatus) => void;
  calculateICanProgress: (iCan: ICanStatement) => number;
  onVocabClick: (term: string) => void;
  unitProgress: number;
}

const getProgressColor = (progress: number): string => {
  const hue = progress * 1.2; // 0 -> 0 (red), 100 -> 120 (green)
  return `hsl(${hue}, 90%, 55%)`; // Using HSL for a smooth color transition
};

const InfoCard: React.FC<{title: string, children: React.ReactNode, className?: string}> = ({ title, children, className }) => {
    return (
        <div className={`bg-white p-4 rounded-lg border border-slate-200 shadow-sm ${className}`}>
            <h3 className="text-md font-display font-semibold text-brand-teal mb-2 uppercase tracking-wider">{title}</h3>
            <div className="text-brand-text leading-relaxed text-sm font-sans">
                {children}
            </div>
        </div>
    );
};

const UnitView: React.FC<UnitViewProps> = ({ unit, studentProgress, onStatusChange, calculateICanProgress, onVocabClick, unitProgress }) => {
  const progressColor = getProgressColor(unitProgress);
  return (
    <div className="p-4 md:p-6 animate-fade-in">
      <header className="mb-6">
        <h1 className="text-4xl font-display font-extrabold mb-1 text-brand-text">{unit.name}</h1>
        <div className="flex gap-4 text-sm text-slate-500 font-sans">
            <span>Exam Weighting: <strong>{unit.examWeighting}</strong></span>
            <span>Suggested Periods: <strong>{unit.classPeriods}</strong></span>
        </div>
      </header>

      <div className="mb-8 bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
        <div className="flex justify-between items-center mb-1">
          <h3 className="text-md font-display font-semibold text-brand-text">Unit Progress</h3>
          <span className="text-lg font-bold transition-colors duration-500" style={{color: progressColor}}>{Math.round(unitProgress)}%</span>
        </div>
        <ProgressBar progress={unitProgress} />
      </div>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <InfoCard title="Key Understanding" className="md:col-span-2">
            <p>{unit.keyUnderstanding}</p>
        </InfoCard>
        <InfoCard title="Big Ideas & Essential Questions">
            <ul className="list-disc pl-5 space-y-2">
                {unit.bigIdeas.map((idea, i) => <li key={i}><strong>{idea.title}:</strong> {idea.question}</li>)}
            </ul>
        </InfoCard>
        <InfoCard title="Science Practices Focus">
            <p>{unit.sciencePractices}</p>
        </InfoCard>
        <InfoCard title="Exam Tips & Boundaries" className="md:col-span-2">
            <p>{unit.examTips}</p>
        </InfoCard>
         <InfoCard title="Suggested Vocabulary" className="md:col-span-2">
            <div className="flex flex-wrap gap-2">
                {unit.vocabulary.map(term => (
                    <button 
                        key={term} 
                        onClick={() => onVocabClick(term)}
                        className="bg-brand-teal/10 text-brand-teal px-2.5 py-1 text-sm rounded-md hover:bg-brand-teal/20 transition-colors duration-200 font-sans"
                    >
                        {term}
                    </button>
                ))}
            </div>
        </InfoCard>
      </div>

      <div>
        <h2 className="text-2xl font-display font-bold text-brand-text mb-4 border-b-2 pb-2" style={{borderColor: unit.color}}>{'Topics'}</h2>
        {unit.topics.map(topic => (
          <Topic
            key={topic.id}
            topic={topic}
            studentProgress={studentProgress}
            onStatusChange={onStatusChange}
            calculateICanProgress={calculateICanProgress}
          />
        ))}
      </div>
    </div>
  );
};

export default UnitView;