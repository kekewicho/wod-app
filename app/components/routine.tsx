'use client'

import { Routine } from "../type";
import { useState, useSyncExternalStore } from "react";
import { BlockCard } from "./block-card";
import { ChevronDown, ChevronUp, Users } from "lucide-react";

type props = {
  routines: Routine[];
};

const STORAGE_KEY = "wod-selected-routine-id";
const STORAGE_EVENT = "wod-routine-change";

function subscribeToRoutineSelection(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getStoredRoutineId(fallbackId: string): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || fallbackId;
  } catch {
    return fallbackId;
  }
}

function hasPartnerInstructions(routine: Routine): boolean {
  return routine.schedule.some((day) =>
    day.blocks.some(
      (block) =>
        Boolean(block.partnerNote) ||
        block.exercises.some((ex) => Boolean(ex.partner))
    )
  );
}

export default function RoutineApp({ routines }: props) {
  const defaultRoutineId = routines[0]?.id ?? "";
  const storedRoutineId = useSyncExternalStore(
    subscribeToRoutineSelection,
    () => getStoredRoutineId(defaultRoutineId),
    () => defaultRoutineId
  );

  const [activeDay, setActiveDay] = useState<number>(
    routines[0]?.schedule[0]?.dayNumber ?? 1
  );
  const [showRoutineInfo, setShowRoutineInfo] = useState<boolean>(false);

  const routine =
    routines.find((r) => r.id === storedRoutineId) ?? routines[0];

  if (!routine) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-6">
        <p className="text-slate-400">No se encontraron rutinas.</p>
      </div>
    );
  }

  const handleSelectRoutine = (nextId: string) => {
    if (nextId === routine.id) return;
    const nextRoutine = routines.find((r) => r.id === nextId);
    if (!nextRoutine) return;

    try {
      window.localStorage.setItem(STORAGE_KEY, nextId);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage access errors
    }

    setActiveDay(nextRoutine.schedule[0]?.dayNumber ?? 1);
    setShowRoutineInfo(false);
  };

  const currentDayData =
    routine.schedule.find((d) => d.dayNumber === activeDay) ??
    routine.schedule[0];

  if (!currentDayData) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex items-center justify-center p-6">
        <p className="text-slate-400">Día no encontrado en esta rutina.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-20 font-sans">
      {/* STICKY HEADER: ROUTINE + DAY SELECTOR */}
      <div className="bg-slate-950/95 sticky top-0 z-10 px-2 pt-3 pb-3 border-b border-slate-900/80 backdrop-blur-sm">
        <div className="max-w-md mx-auto space-y-2.5">
          {routines.length > 1 && (
            <div
              className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
              role="tablist"
              aria-label="Selector de rutina"
            >
              {routines.map((r) => {
                const isSelected = r.id === routine.id;
                const isPartner = hasPartnerInstructions(r);
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectRoutine(r.id)}
                    className={`
                      flex-1 min-w-[130px] px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200
                      flex items-center justify-center gap-1.5 border text-center
                      ${
                        isSelected
                          ? "bg-slate-800 text-amber-400 border-amber-500/60 shadow-sm"
                          : "bg-slate-900/70 text-slate-400 border-slate-800 hover:bg-slate-800/70 hover:text-slate-200"
                      }
                    `}
                  >
                    {isPartner && (
                      <Users size={13} className="text-emerald-400 flex-shrink-0" />
                    )}
                    <span className="truncate">{r.shortName || r.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* DAY SELECTOR */}
          <div className="flex justify-between gap-2">
            {routine.schedule.map((day) => (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => setActiveDay(day.dayNumber)}
                className={`
                  flex-1 py-2.5 rounded-lg font-bold text-sm transition-all duration-200
                  flex flex-col items-center justify-center border
                  ${
                    currentDayData.dayNumber === day.dayNumber
                      ? "bg-amber-500 text-slate-950 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)] transform -translate-y-0.5"
                      : "bg-slate-900 text-slate-500 border-slate-800 hover:bg-slate-800"
                  }
                `}
              >
                <span className="text-[10px] uppercase opacity-70">Día</span>
                <span className="text-lg leading-none">{day.dayNumber}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <main className="p-4 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* ROUTINE SUMMARY TOGGLE */}
        <div className="mb-4">
          <button
            type="button"
            onClick={() => setShowRoutineInfo((prev) => !prev)}
            className="w-full flex items-center justify-between text-left bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-lg px-3 py-2 text-xs text-slate-400 transition-colors"
          >
            <span className="truncate font-medium text-slate-300">
              {routine.name}
            </span>
            <span className="flex items-center gap-1 text-slate-500 flex-shrink-0 ml-2">
              <span>{routine.frequency}</span>
              {showRoutineInfo ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </span>
          </button>

          {showRoutineInfo && (
            <div className="mt-2 bg-slate-900/80 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 space-y-2">
              <p className="leading-relaxed text-slate-400">{routine.description}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="bg-slate-800 px-2 py-0.5 rounded text-amber-400">
                  {routine.goal}
                </span>
                <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300">
                  {routine.level}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="mb-6 text-center">
          <h2 className="text-2xl text-white font-bold mb-1">
            {currentDayData.title}
          </h2>
          <div className="inline-block bg-slate-800 px-3 py-1 rounded-full text-xs text-slate-400 border border-slate-700">
            Enfoque: <span className="text-amber-400">{currentDayData.focus}</span>
          </div>
        </div>

        <div className="space-y-6">
          {currentDayData.blocks.map((block) => (
            <BlockCard key={block.blockId} block={block} />
          ))}
        </div>
      </main>

      <footer className="text-center p-6 text-slate-600 text-xs">
        <p>{routine.name}</p>
        <p className="mt-1">Descansa bien, come mejor.</p>
      </footer>
    </div>
  );
}