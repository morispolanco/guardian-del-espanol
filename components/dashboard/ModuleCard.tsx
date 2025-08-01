import React from 'react';
import { Module } from '../../types';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import { LockIcon } from '../../constants';

interface ModuleCardProps {
  module: Module;
  progress: number;
  isLocked: boolean;
  onClick: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, progress, isLocked, onClick }) => {
  const cardClasses = isLocked 
    ? 'opacity-60 bg-gray-50 cursor-not-allowed'
    : 'hover:shadow-lg transition-shadow duration-300 cursor-pointer';

  return (
    <Card className={cardClasses} onClick={isLocked ? undefined : onClick}>
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-4">
            <h3 className="text-lg font-semibold text-gray-900">{module.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{module.description}</p>
          </div>
          <div className="ml-4 flex-shrink-0 flex flex-col items-center space-y-2">
            {module.icon}
            {isLocked && <LockIcon />}
          </div>
        </div>
        <div className="mt-4">
          <ProgressBar progress={isLocked ? 0 : progress} />
        </div>
      </div>
    </Card>
  );
};

export default ModuleCard;