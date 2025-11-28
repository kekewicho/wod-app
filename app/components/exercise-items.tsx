import { Exercise, BlockType } from "../type";
import { Clock, Info } from 'lucide-react';

type ExerciseItemProps = {
  exercise: Exercise,
  type: BlockType
}

export const ExerciseItem: React.FC<ExerciseItemProps> = ({ exercise, type }) => {
  return (
    <div className="mb-4 last:mb-0 border-l-2 border-slate-700 pl-3 py-1">
      <div className="flex justify-between items-start">
        <h4 className="font-bold text-slate-100 text-lg">{exercise.name}</h4>
        {exercise.sets && (
          <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded font-mono">
            {exercise.sets} x {exercise.reps}
          </span>
        )}
        {!exercise.sets && exercise.reps && (
          <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded font-mono">
            x {exercise.reps}
          </span>
        )}
      </div>
      
      {exercise.weightGuidance && (
        <p className="text-amber-500 text-sm font-medium mt-1">
          Peso: {exercise.weightGuidance}
        </p>
      )}
      
      {exercise.notes && (
        <div className="flex items-start mt-2 text-slate-400 text-sm italic">
          <Info size={14} className="mt-1 mr-1 flex-shrink-0" />
          <p>{exercise.notes}</p>
        </div>
      )}
      
      {exercise.rest && type !== 'wod' && (
        <div className="flex items-center mt-2 text-slate-500 text-xs">
          <Clock size={12} className="mr-1" />
          <span>Descanso: {exercise.rest}</span>
        </div>
      )}
    </div>
  );
};