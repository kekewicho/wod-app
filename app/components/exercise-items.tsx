import { Exercise, BlockType } from "../type";
import { Clock, Info, Users } from 'lucide-react';

type ExerciseItemProps = {
  exercise: Exercise,
  type: BlockType
}

export const ExerciseItem: React.FC<ExerciseItemProps> = ({ exercise, type }) => {
  return (
    <div className="mb-4 last:mb-0 border-l-2 border-slate-700 pl-3 py-1">
      <div className="flex justify-between items-start gap-2">
        <h4 className="font-bold text-slate-100 text-lg">{exercise.name}</h4>
        {exercise.sets && (
          <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded font-mono flex-shrink-0">
            {exercise.sets} x {exercise.reps}
          </span>
        )}
        {!exercise.sets && exercise.reps && (
          <span className="bg-slate-800 text-slate-300 text-xs px-2 py-1 rounded font-mono flex-shrink-0">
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

      {exercise.partner && (
        <div className="mt-3 bg-emerald-950/30 border border-emerald-500/30 rounded-md p-2.5">
          {typeof exercise.partner === 'string' ? (
            <div className="flex items-start gap-2 text-xs text-emerald-200">
              <Users size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold text-emerald-400 block mb-0.5">
                  Mientras tanto, tu pareja:
                </span>
                <p className="text-emerald-100/90 leading-relaxed">{exercise.partner}</p>
              </div>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-400">
                  <Users size={13} />
                  {exercise.partner.label || "Mientras tanto, tu pareja"}
                </span>
                {exercise.partner.sets && (
                  <span className="bg-emerald-950/80 border border-emerald-500/30 text-emerald-200 text-xs px-2 py-0.5 rounded font-mono">
                    {exercise.partner.sets} x {exercise.partner.reps}
                  </span>
                )}
                {!exercise.partner.sets && exercise.partner.reps && (
                  <span className="bg-emerald-950/80 border border-emerald-500/30 text-emerald-200 text-xs px-2 py-0.5 rounded font-mono">
                    x {exercise.partner.reps}
                  </span>
                )}
              </div>

              <p className="font-semibold text-sm text-emerald-100">
                {exercise.partner.name}
              </p>

              {exercise.partner.weightGuidance && (
                <p className="text-amber-400 text-xs font-medium">
                  Peso: {exercise.partner.weightGuidance}
                </p>
              )}

              {exercise.partner.notes && (
                <p className="text-xs text-emerald-200/80 italic leading-relaxed">
                  {exercise.partner.notes}
                </p>
              )}

              {exercise.partner.rest && type !== 'wod' && (
                <div className="flex items-center text-emerald-300/70 text-[11px] pt-0.5">
                  <Clock size={11} className="mr-1" />
                  <span>Descanso: {exercise.partner.rest}</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};