
import React from 'react';

interface SkillBadgeProps {
  skill: string;
}

const SkillBadge: React.FC<SkillBadgeProps> = ({ skill }) => {
  return (
    <span className="inline-block bg-slate-200 text-slate-700 text-sm font-medium px-3 py-1 rounded-full">
      {skill}
    </span>
  );
};

export default SkillBadge;
