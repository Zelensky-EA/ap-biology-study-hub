import React from 'react';
import { KeyConcept as KeyConceptType, ProgressStatus } from '../types';
import { CheckCircleIcon, QuestionMarkCircleIcon, XCircleIcon } from './icons';

interface KeyConceptProps {
  concept: KeyConceptType;
  status: ProgressStatus;
  onStatusChange: (conceptId: string, status: ProgressStatus) => void;
}

const statusConfig = {
    [ProgressStatus.Yes]: {
        button: "bg-green-200 text-green-800 hover:bg-green-300",
        icon: <CheckCircleIcon className="w-5 h-5" />
    },
    [ProgressStatus.Maybe]: {
        button: "bg-yellow-200 text-yellow-800 hover:bg-yellow-300",
        icon: <QuestionMarkCircleIcon className="w-5 h-5" />
    },
    [ProgressStatus.No]: {
        button: "bg-red-200 text-red-800 hover:bg-red-300",
        icon: <XCircleIcon className="w-5 h-5" />
    },
     [ProgressStatus.Unselected]: {
        button: "",
        icon: null
    }
}

const formatChapterReference = (chapterString: string): string => {
    const parts = chapterString.split('.');
    if (parts.length === 2) {
        return `Chapter ${parts[0]}, Section ${parts[1]}`;
    }
    // Fallback for unexpected formats, though not expected with current data
    return `Chapter ${chapterString}`;
}

const KeyConcept: React.FC<KeyConceptProps> = ({ concept, status, onStatusChange }) => {
  return (
    <div className="py-3 px-4 bg-slate-50 rounded-lg flex items-start gap-4">
      <div className="flex-1">
        <p className="text-brand-text">{concept.text}</p>
        {concept.campbellChapter && (
          <p className="text-xs font-semibold text-brand-teal mt-1.5">
            Campbell Biology: {formatChapterReference(concept.campbellChapter)}
          </p>
        )}
      </div>
      <div className="flex gap-2">
        {(Object.keys(ProgressStatus) as Array<keyof typeof ProgressStatus>)
            .filter(key => ProgressStatus[key] !== ProgressStatus.Unselected)
            .map(key => {
            const currentStatus = ProgressStatus[key];
            const isActive = status === currentStatus;
            return (
                 <button
                    key={currentStatus}
                    onClick={() => onStatusChange(concept.id, isActive ? ProgressStatus.Unselected : currentStatus)}
                    className={`p-2 rounded-full transition-all duration-200 ${
                        isActive ? statusConfig[currentStatus].button : 'bg-slate-200 hover:bg-slate-300 text-slate-600'
                    }`}
                    aria-label={`Mark as ${currentStatus}`}
                    title={`Mark as ${currentStatus}`}
                >
                    {statusConfig[currentStatus].icon}
                </button>
            )
        })}
      </div>
    </div>
  );
};

export default KeyConcept;