import React, { useState } from 'react';
import { BookOpen, Wind, Zap, ChevronsDown, Activity, CornerUpRight } from 'lucide-react';

type Term = 'drs' | 'dirty-air' | 'undercut' | 'porpoising' | 'apex';

const TechGlossary: React.FC = () => {
  const [activeTerm, setActiveTerm] = useState<Term>('drs');

  const terms: {id: Term, label: string, desc: string}[] = [
      { id: 'drs', label: 'DRS', desc: 'Drag Reduction System' },
      { id: 'dirty-air', label: 'Dirty Air', desc: 'Turbulent Wake' },
      { id: 'undercut', label: 'The Undercut', desc: 'Strategic Pit Stop' },
      { id: 'porpoising', label: 'Porpoising', desc: 'Aerodynamic Bouncing' },
      { id: 'apex', label: 'The Apex', desc: 'Racing Line Geometry' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Sidebar List */}
      <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 flex flex-col space-y-2">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <BookOpen className="mr-2 text-f1-red" /> Tech Glossary
        </h3>
        
        {terms.map((t) => (
            <button 
                key={t.id}
                onClick={() => setActiveTerm(t.id)}
                className={`p-4 text-left rounded-lg transition-all border ${activeTerm === t.id ? 'bg-f1-red/10 border-f1-red text-white' : 'bg-transparent border-transparent text-gray-400 hover:bg-white/5'}`}
            >
                <div className="font-bold">{t.label}</div>
                <div className="text-xs opacity-70">{t.desc}</div>
            </button>
        ))}
      </div>

      {/* Visual Stage */}
      <div className="lg:col-span-2 bg-gradient-to-br from-f1-dark to-f1-darker rounded-xl border border-f1-gray/50 p-8 flex flex-col items-center justify-center relative overflow-hidden">
        
        {/* DRS Animation */}
        {activeTerm === 'drs' && (
            <div className="w-full max-w-md">
                <div className="relative h-40 bg-f1-gray/10 rounded-lg flex items-center justify-center mb-8 border border-white/5">
                    {/* Simplified Rear Wing */}
                    <div className="relative w-48 h-24">
                        <div className="absolute bottom-0 left-4 w-2 h-20 bg-gray-600"></div>
                        <div className="absolute bottom-0 right-4 w-2 h-20 bg-gray-600"></div>
                        <div className="absolute bottom-12 left-0 w-full h-4 bg-gray-400 rounded"></div>
                        <div className="absolute bottom-20 left-0 w-full h-3 bg-f1-red rounded origin-bottom-right transition-transform duration-700 ease-in-out hover:rotate-[-25deg] cursor-pointer group">
                             <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs text-white bg-black/50 px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                Hover to Activate DRS
                             </div>
                        </div>
                    </div>
                </div>
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Drag Reduction System (DRS)</h2>
                    <p className="text-gray-400">
                        A movable flap on the rear wing. When opened (in specific zones), it reduces aerodynamic drag, allowing the car to gain 10-15 km/h top speed to aid overtaking.
                    </p>
                </div>
            </div>
        )}

        {/* Dirty Air Animation */}
        {activeTerm === 'dirty-air' && (
            <div className="w-full max-w-md">
                 <div className="relative h-48 bg-f1-gray/10 rounded-lg flex items-center justify-center mb-8 border border-white/5 overflow-hidden group">
                    <div className="absolute left-10 w-24 h-12 bg-blue-600 rounded-lg z-10 flex items-center justify-center text-xs font-bold">Lead Car</div>
                    
                    <div className="absolute left-36 top-1/2 -translate-y-1/2 w-40 h-20 flex flex-col justify-between opacity-50">
                        <div className="w-full h-0.5 bg-white animate-[pulse_1s_ease-in-out_infinite] delay-75"></div>
                        <div className="w-full h-0.5 bg-white animate-[pulse_1.2s_ease-in-out_infinite] delay-150 skew-y-6"></div>
                        <div className="w-full h-0.5 bg-white animate-[pulse_0.8s_ease-in-out_infinite] delay-0 -skew-y-6"></div>
                         <div className="w-full h-0.5 bg-white animate-[pulse_1.5s_ease-in-out_infinite] delay-300"></div>
                    </div>

                    <div className="absolute right-10 w-24 h-12 bg-f1-red rounded-lg z-10 flex items-center justify-center text-xs font-bold animate-[vibrate_0.5s_linear_infinite]">Following</div>
                    
                    <style>{`
                        @keyframes vibrate {
                            0% { transform: translate(0, 0); }
                            25% { transform: translate(1px, 1px); }
                            50% { transform: translate(-1px, -1px); }
                            75% { transform: translate(-1px, 1px); }
                            100% { transform: translate(1px, -1px); }
                        }
                    `}</style>
                </div>
                 <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Dirty Air</h2>
                    <p className="text-gray-400">
                        Turbulent air left behind by a leading car. This reduces the downforce of the following car, causing it to slide more, overheat tires, and lose performance.
                    </p>
                </div>
            </div>
        )}

        {/* Undercut Animation */}
        {activeTerm === 'undercut' && (
            <div className="w-full max-w-md">
                <div className="relative h-48 bg-f1-gray/10 rounded-lg flex flex-col items-center justify-center mb-8 border border-white/5 p-4">
                     <div className="flex justify-between w-full mb-2">
                        <span className="text-xs text-blue-400">Car A (Old Tires)</span>
                        <span className="text-xs text-f1-red">Car B (Fresh Tires)</span>
                     </div>
                     <div className="w-full space-y-4">
                        <div className="w-full bg-gray-700 h-4 rounded overflow-hidden">
                            <div className="bg-blue-500 h-full w-[60%] transition-all duration-1000"></div>
                        </div>
                        <div className="w-full bg-gray-700 h-4 rounded overflow-hidden">
                             <div className="bg-f1-red h-full w-[90%] animate-pulse"></div>
                        </div>
                     </div>
                     <ChevronsDown className="text-white mt-4 animate-bounce" />
                </div>
                 <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">The Undercut</h2>
                    <p className="text-gray-400">
                        Pitting 1-2 laps earlier than your rival to get on fresh, faster tires. By the time your rival pits, you have driven faster laps and overtake them while they are in the pits.
                    </p>
                </div>
            </div>
        )}

        {/* Porpoising Animation */}
        {activeTerm === 'porpoising' && (
            <div className="w-full max-w-md">
                 <div className="relative h-48 bg-f1-gray/10 rounded-lg flex items-center justify-center mb-8 border border-white/5">
                    <div className="w-32 h-10 bg-f1-red rounded-lg flex items-center justify-center text-xs font-bold text-white animate-[bounce_0.2s_infinite]">
                        Ground Effect
                    </div>
                    <div className="absolute bottom-10 w-40 h-1 bg-gray-500"></div>
                </div>
                 <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">Porpoising</h2>
                    <p className="text-gray-400">
                        A violent bouncing motion caused when the car is sucked too close to the ground by aerodynamics, stalls, pops up, and then gets sucked down again repeatedly.
                    </p>
                </div>
            </div>
        )}

        {/* Apex Animation */}
        {activeTerm === 'apex' && (
            <div className="w-full max-w-md">
                 <div className="relative h-48 bg-f1-gray/10 rounded-lg flex items-center justify-center mb-8 border border-white/5 overflow-hidden">
                    {/* Track */}
                    <div className="w-64 h-64 border-[40px] border-gray-700 rounded-full absolute -top-10 -right-10"></div>
                    {/* Racing Line */}
                    <svg className="absolute w-full h-full pointer-events-none">
                        <path d="M 0 150 Q 150 150 200 0" fill="none" stroke="#FF1801" strokeWidth="4" strokeDasharray="10 5" />
                        <circle cx="155" cy="115" r="6" fill="#ffff00" className="animate-ping" />
                        <circle cx="155" cy="115" r="4" fill="#ffff00" />
                    </svg>
                    <div className="absolute bottom-4 right-4 text-xs text-yellow-400 font-bold">THE APEX</div>
                </div>
                 <div className="text-center">
                    <h2 className="text-2xl font-bold text-white mb-2">The Apex</h2>
                    <p className="text-gray-400">
                        The geometric center of the turn. Hitting the apex allows a driver to take the straightest possible line through a corner, maintaining maximum speed.
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default TechGlossary;