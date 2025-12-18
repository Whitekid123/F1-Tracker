import React from 'react';
import { Race } from '../types';
import { Activity, Gauge, Zap, TrendingUp, RotateCw, GitCommit, Wind, Settings } from 'lucide-react';

interface CircuitAnalyzerProps {
  race: Race | null;
}

interface CircuitStats {
  downforce: string;
  tireStress: number;
  topSpeed: number;
  overtaking: string;
  fullThrottle: number; // percentage
  gearChanges: number; // per lap
}

const getCircuitStats = (circuitId: string): CircuitStats => {
  const stats: Record<string, CircuitStats> = {
    monaco: { downforce: 'Maximum', tireStress: 2, topSpeed: 290, overtaking: 'Very Hard', fullThrottle: 30, gearChanges: 54 },
    monza: { downforce: 'Low', tireStress: 4, topSpeed: 360, overtaking: 'Easy', fullThrottle: 80, gearChanges: 36 },
    spa: { downforce: 'Medium', tireStress: 5, topSpeed: 340, overtaking: 'Medium', fullThrottle: 70, gearChanges: 44 },
    silverstone: { downforce: 'High', tireStress: 5, topSpeed: 330, overtaking: 'Medium', fullThrottle: 72, gearChanges: 40 },
    suzuka: { downforce: 'High', tireStress: 5, topSpeed: 320, overtaking: 'Hard', fullThrottle: 65, gearChanges: 48 },
    bahrain: { downforce: 'Medium', tireStress: 4, topSpeed: 325, overtaking: 'Easy', fullThrottle: 60, gearChanges: 58 },
    jeddah: { downforce: 'Low', tireStress: 4, topSpeed: 335, overtaking: 'Medium', fullThrottle: 79, gearChanges: 46 },
  };
  return stats[circuitId] || { downforce: 'Medium', tireStress: 3, topSpeed: 320, overtaking: 'Medium', fullThrottle: 60, gearChanges: 50 };
};

const CircuitAnalyzer: React.FC<CircuitAnalyzerProps> = ({ race }) => {
  if (!race) return null;

  const stats = getCircuitStats(race.Circuit.circuitId);

  return (
    <div className="bg-f1-dark/80 backdrop-blur-sm rounded-xl border border-f1-gray/50 p-6 shadow-xl h-full flex flex-col relative overflow-hidden group">
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 -translate-y-8 translate-x-8 rotate-45"></div>

      <div className="flex items-center justify-between mb-6 border-b border-f1-gray/30 pb-4">
        <div className="flex items-center">
             <div className="bg-f1-red/10 p-2 rounded mr-3">
                <Activity className="text-f1-red" size={20} />
             </div>
            <div>
                <h3 className="text-lg font-bold text-white leading-none">Circuit Data</h3>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">Engineering Report</span>
            </div>
        </div>
        <Settings size={16} className="text-gray-600" />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        {/* Track Visual */}
        <div className="w-full h-32 bg-black/40 rounded-lg mb-6 border border-f1-gray/30 flex items-center justify-center relative overflow-hidden group">
            <div className={`absolute inset-0 opacity-40 bg-contain bg-center bg-no-repeat grayscale transition-all duration-500 group-hover:scale-105 group-hover:opacity-60`} style={{ backgroundImage: `url('https://media.formula1.com/image/upload/f_auto/q_auto/v1677244985/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/${race.Circuit.Location.country}_Circuit.png')` }}></div>
            <div className="z-10 text-center bg-black/60 backdrop-blur-sm px-4 py-2 rounded border border-white/10">
                <span className="text-white font-mono text-xl font-bold tracking-widest uppercase">{race.Circuit.circuitId.slice(0,3)}</span>
            </div>
        </div>

        <div className="space-y-4">
          {/* Main 3 Metrics */}
          <div className="grid grid-cols-3 gap-3 mb-2">
             <div className="bg-f1-gray/10 p-3 rounded border border-f1-gray/30 text-center hover:border-f1-gray/50 transition-colors">
                <div className="text-[9px] text-gray-400 uppercase tracking-widest mb-1">V-Max</div>
                <div className="font-mono font-bold text-white text-lg">{stats.topSpeed}</div>
                <div className="text-[9px] text-gray-500">km/h</div>
             </div>
             <div className="bg-f1-gray/10 p-3 rounded border border-f1-gray/30 text-center hover:border-f1-gray/50 transition-colors">
                <div className="text-[9px] text-gray-400 uppercase tracking-widest mb-1">Throttle</div>
                <div className="font-mono font-bold text-f1-red text-lg">{stats.fullThrottle}%</div>
                <div className="text-[9px] text-gray-500">Time</div>
             </div>
             <div className="bg-f1-gray/10 p-3 rounded border border-f1-gray/30 text-center hover:border-f1-gray/50 transition-colors">
                <div className="text-[9px] text-gray-400 uppercase tracking-widest mb-1">Shifts</div>
                <div className="font-mono font-bold text-white text-lg">{stats.gearChanges}</div>
                <div className="text-[9px] text-gray-500">/ Lap</div>
             </div>
          </div>

          <div className="bg-black/20 p-4 rounded-lg border border-f1-gray/30 space-y-4">
            {/* Downforce */}
            <div>
                <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-400 flex items-center"><Wind size={12} className="mr-1.5"/> Aero Load</span>
                    <span className={`font-bold ${stats.downforce === 'Low' ? 'text-green-400' : stats.downforce === 'Maximum' ? 'text-f1-red' : 'text-yellow-400'}`}>
                        {stats.downforce}
                    </span>
                </div>
                <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden">
                    <div 
                        className={`h-full transition-all duration-1000 ${stats.downforce === 'Low' ? 'bg-green-400' : stats.downforce === 'Maximum' ? 'bg-f1-red' : 'bg-yellow-400'}`}
                        style={{ width: stats.downforce === 'Low' ? '30%' : stats.downforce === 'Maximum' ? '95%' : '60%' }}
                    ></div>
                </div>
            </div>

            {/* Tire Stress */}
            <div>
                <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-400 flex items-center"><RotateCw size={12} className="mr-1.5"/> Tire Energy</span>
                    <span className="text-gray-500 text-[10px] uppercase">Severity {stats.tireStress}/5</span>
                </div>
                <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map(lvl => (
                    <div key={lvl} className={`flex-1 h-1.5 rounded-sm transition-all duration-500 ${lvl <= stats.tireStress ? 'bg-f1-red' : 'bg-gray-800'}`}></div> 
                    ))}
                </div>
            </div>
             
             {/* Overtaking */}
             <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                 <span className="text-gray-400 text-xs flex items-center"><GitCommit size={12} className="mr-1.5"/> Overtaking Delta</span>
                 <span className={`text-xs font-bold px-2 py-0.5 rounded ${stats.overtaking === 'Easy' ? 'bg-green-900/30 text-green-400 border border-green-500/30' : stats.overtaking === 'Very Hard' ? 'bg-red-900/30 text-red-400 border border-red-500/30' : 'bg-yellow-900/30 text-yellow-400 border border-yellow-500/30'}`}>
                     {stats.overtaking}
                 </span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CircuitAnalyzer;