import React, { useState } from 'react';
import { courseData, equationGroups } from './constants';
import { useStudentProgress } from './hooks/useStudentProgress';
import UnitView from './components/UnitView';
import CourseProgress from './components/CourseProgress';
import VocabularyModal from './components/VocabularyModal';
import UnitSelection from './components/UnitSelection';
import EquationsGuide from './components/EquationsGuide';
import ExamSuccessGuide from './components/ExamSuccessGuide';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string | null>(null);
  const [selectedVocabTerm, setSelectedVocabTerm] = useState<string | null>(null);
  
  const { 
    progress, 
    updateProgress, 
    calculateICanProgress, 
    unitProgressCalculations, 
    overallCourseProgress 
  } = useStudentProgress();

  const selectedUnit = courseData.units.find(u => u.id === currentView);

  if (currentView === null) {
    return (
      <div className="min-h-screen flex flex-col">
        <main className="flex-grow flex items-center justify-center">
            <UnitSelection 
              units={courseData.units} 
              onSelectUnit={setCurrentView}
              onSelectEquations={() => setCurrentView('equations')}
              onSelectExamSuccess={() => setCurrentView('exam-success')}
              overallProgress={overallCourseProgress}
              unitProgress={unitProgressCalculations} 
            />
        </main>
        <div className="text-center py-8 px-4">
          <p className="font-display italic text-lg text-slate-600">
            "I will fail. I will learn from that failure. I will try again."
          </p>
        </div>
        <footer className="text-center p-4 text-slate-500 text-sm border-t border-slate-200">
            Created by: Mr. Anthony Zelensky 2025
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <VocabularyModal term={selectedVocabTerm} onClose={() => setSelectedVocabTerm(null)} />
      
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-4 md:fixed md:h-full overflow-y-auto">
        <div className="mb-6">
          <button onClick={() => setCurrentView(null)} className="w-full group py-2">
            <h1 className="text-2xl font-display font-bold text-brand-text text-center group-hover:text-brand-teal transition-colors">AP Biology</h1>
          </button>
        </div>
        <nav>
          <ul>
            {courseData.units.map(unit => {
              const isActive = currentView === unit.id;
              return (
                <li key={unit.id}>
                  <button
                    onClick={() => setCurrentView(unit.id)}
                    className={`w-full text-left p-3 my-1 rounded-md transition-all duration-200 text-sm font-medium ${
                      isActive
                        ? 'text-brand-teal bg-brand-teal/10 font-bold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-brand-teal'
                    }`}
                    style={{
                      borderLeft: isActive ? `4px solid ${unit.color}` : '4px solid transparent',
                    }}
                  >
                    {unit.name}
                  </button>
                </li>
              );
            })}
             <li>
                <button
                  onClick={() => setCurrentView('equations')}
                   className={`w-full text-left p-3 my-1 rounded-md transition-all duration-200 text-sm font-medium ${
                    currentView === 'equations'
                      ? 'text-brand-teal bg-brand-teal/10 font-bold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-brand-teal'
                  }`}
                  style={{
                    borderLeft: currentView === 'equations' ? `4px solid #008080` : '4px solid transparent',
                  }}
                >
                  Equations Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('exam-success')}
                  className={`w-full text-left p-3 my-1 rounded-md transition-all duration-200 text-sm font-medium ${
                    currentView === 'exam-success'
                      ? 'text-brand-teal bg-brand-teal/10 font-bold'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-brand-teal'
                  }`}
                  style={{
                    borderLeft: currentView === 'exam-success' ? `4px solid #3A86FF` : '4px solid transparent',
                  }}
                >
                  Exam Success Guide
                </button>
              </li>
          </ul>
        </nav>
      </aside>

      <div className="flex-1 md:ml-64 flex flex-col">
        <main className="flex-grow p-1 sm:p-2 md:p-4">
            {selectedUnit ? (
                <UnitView
                    unit={selectedUnit}
                    studentProgress={progress}
                    onStatusChange={updateProgress}
                    calculateICanProgress={calculateICanProgress}
                    onVocabClick={(term) => setSelectedVocabTerm(term)}
                    unitProgress={unitProgressCalculations[selectedUnit.id] || 0}
                />
            ) : currentView === 'equations' ? (
                <EquationsGuide equationGroups={equationGroups} />
            ) : currentView === 'exam-success' ? (
                <ExamSuccessGuide />
            ) : null}
        </main>
        <footer className="text-center p-4 text-slate-500 text-sm border-t border-slate-200">
            Created by: Mr. Anthony Zelensky 2025
        </footer>
      </div>
    </div>
  );
};

export default App;