'use client'

import { Routine } from "../type";
import { useState } from "react";
import { BlockCard } from "./block-card";

type props = {
    routine: Routine
}

export default function RoutineApp({ routine }: props) {

  const [activeDay, setActiveDay] = useState<number>(1);
  
  // Find day safely
  const currentDayData = routine.schedule.find(d => d.dayNumber === activeDay);

  if (!currentDayData) return <div>Day not found</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 pb-20 font-sans">
      

      {/* DAY SELECTOR */}
      <div className="bg-slate-950 sticky top-0 z-10 px-2 py-3 border-b border-slate-900/50 backdrop-blur-sm">
        <div className="flex justify-between gap-2 max-w-md mx-auto">
          {routine.schedule.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => setActiveDay(day.dayNumber)}
              className={`
                flex-1 py-3 rounded-lg font-bold text-sm transition-all duration-200
                flex flex-col items-center justify-center border
                ${activeDay === day.dayNumber 
                  ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.3)] transform -translate-y-1' 
                  : 'bg-slate-900 text-slate-500 border-slate-800 hover:bg-slate-800'}
              `}
            >
              <span className="text-[10px] uppercase opacity-70">Día</span>
              <span className="text-lg leading-none">{day.dayNumber}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT AREA */}
      <main className="p-4 max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="mb-6 text-center">
            <h2 className="text-2xl text-white font-bold mb-1">{currentDayData.title}</h2>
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
        <p>Barbell Operator Program</p>
        <p className="mt-1">Descansa bien, come mejor.</p>
      </footer>

    </div>
  );
}