import React from 'react';

interface ProgressBarProps {
  progress: number;
}

// Calculates a color from red to green based on progress percentage.
const getProgressColor = (progress: number): string => {
  // progress is 0-100
  const hue = progress * 1.2; // 0 -> 0 (red), 100 -> 120 (green)
  return `hsl(${hue}, 90%, 45%)`; // Using HSL for a smooth color transition
};

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  const color = getProgressColor(progress);

  return (
    <div className="w-full bg-slate-200 rounded-full h-2.5 my-2">
      <div
        className="h-2.5 rounded-full transition-all duration-500"
        style={{ width: `${progress}%`, backgroundColor: color }}
      ></div>
    </div>
  );
};

export default ProgressBar;