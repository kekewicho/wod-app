import { Block } from '../type';
import { ExerciseItem } from './exercise-items';
import { 
  Dumbbell, 
  Flame, 
  Clock, 
  Zap, 
  Activity,
  Users
} from 'lucide-react';

interface BlockCardProps {
  block: Block;
}

export const BlockCard: React.FC<BlockCardProps> = ({ block }) => {
  const isWod = block.type === 'wod' || block.type === 'conditioning';
  const isPower = block.type === 'power' || block.type === 'activation';
  
  let borderColor = 'border-l-4 border-slate-600';
  let icon = <Dumbbell className="text-slate-400" />;
  let headerBg = 'bg-slate-800/50';

  if (isPower) {
    borderColor = 'border-l-4 border-amber-500';
    icon = <Zap className="text-amber-500" />;
    headerBg = 'bg-amber-900/20';
  } else if (isWod) {
    borderColor = 'border-l-4 border-red-500';
    icon = <Flame className="text-red-500" />;
    headerBg = 'bg-red-900/20';
  } else if (block.type === 'strength' || block.type === 'hypertrophy' || block.type === 'accessory') {
    borderColor = 'border-l-4 border-blue-500';
    icon = <Activity className="text-blue-500" />;
    headerBg = 'bg-blue-900/20';
  }

  return (
    <div className={`mb-6 bg-slate-900 rounded-lg overflow-hidden shadow-lg ${borderColor}`}>
      <div className={`${headerBg} p-4 flex items-center justify-between`}>
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="font-bold text-white uppercase tracking-wider text-sm">
            {block.title}
          </h3>
        </div>
        {isWod && block.wodDetails && (
          <span className="text-red-400 font-mono text-xs font-bold border border-red-500/50 px-2 py-1 rounded">
            {block.wodDetails.format}
          </span>
        )}
      </div>

      <div className="p-4">
        {block.partnerNote && (
          <div className="mb-4 bg-emerald-950/40 border border-emerald-500/30 rounded-md p-3 flex items-start gap-2 text-xs text-emerald-200">
            <Users size={15} className="text-emerald-400 mt-0.5 flex-shrink-0" />
            <p className="leading-relaxed">{block.partnerNote}</p>
          </div>
        )}

        {isWod && block.wodDetails && (
          <div className="mb-4 bg-slate-950 p-3 rounded border border-slate-800">
            <div className="flex items-center justify-between text-slate-300 text-sm mb-2">
              <span className="font-bold">Estructura:</span>
              <span className="font-mono">{block.wodDetails.scheme || block.wodDetails.duration}</span>
            </div>
            {block.wodDetails.timeCap && (
              <div className="text-xs text-slate-500 flex items-center">
                <Clock size={12} className="mr-1"/> Time Cap: {block.wodDetails.timeCap}
              </div>
            )}
            {block.wodDetails.description && (
               <p className="text-xs text-slate-400 mt-1 border-t border-slate-800 pt-1">
                 {block.wodDetails.description}
               </p>
            )}
          </div>
        )}

        {block.exercises.map((ex, idx) => (
          <ExerciseItem key={ex.id ?? idx} exercise={ex} type={block.type} />
        ))}
      </div>
    </div>
  );
};
