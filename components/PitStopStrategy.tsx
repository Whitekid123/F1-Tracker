import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Timer, Layers, Circle } from 'lucide-react';

type Compound = 'Soft' | 'Medium' | 'Hard';

const PitStopStrategy: React.FC = () => {
  // Simulation Parameters
  const [totalLaps, setTotalLaps] = useState(52); 
  const [pitLoss, setPitLoss] = useState(22); 
  const [compound, setCompound] = useState<Compound>('Medium');
  
  // Base stats influenced by Compound
  const getCompoundStats = (c: Compound) => {
      switch(c) {
          case 'Soft': return { baseSpeed: 90.0, deg: 0.25, color: '#FF1801' }; // Fast but high deg
          case 'Medium': return { baseSpeed: 90.5, deg: 0.15, color: '#FCD34D' }; // Balanced
          case 'Hard': return { baseSpeed: 91.2, deg: 0.08, color: '#FFFFFF' }; // Slow but durable
      }
  };

  const currentStats = getCompoundStats(compound);

  const simulationData = useMemo(() => {
    const data = [];
    let oneStopTotal = 0;
    let twoStopTotal = 0;

    let oneStopTiresAge = 0;
    let twoStopTiresAge = 0;

    // Strategy 1: Pit at 50%
    const oneStopLap = Math.floor(totalLaps / 2);
    // Strategy 2: Pit at 33% and 66%
    const twoStopLap1 = Math.floor(totalLaps / 3);
    const twoStopLap2 = Math.floor((totalLaps / 3) * 2);

    for (let lap = 1; lap <= totalLaps; lap++) {
      // 1-Stop Calculation
      let time1 = currentStats.baseSpeed + (oneStopTiresAge * currentStats.deg);
      if (lap === oneStopLap) {
        time1 += pitLoss;
        oneStopTiresAge = 0; 
      } else {
        oneStopTiresAge++;
      }
      oneStopTotal += time1;

      // 2-Stop Calculation (Pushing harder on 2-stop, so slightly less base time maybe? kept simple here)
      let time2 = currentStats.baseSpeed + (twoStopTiresAge * currentStats.deg); 
      if (lap === twoStopLap1 || lap === twoStopLap2) {
        time2 += pitLoss;
        twoStopTiresAge = 0;
      } else {
        twoStopTiresAge++;
      }
      twoStopTotal += time2;

      data.push({
        lap,
        Strategy1: parseFloat(time1.toFixed(3)),
        Strategy2: parseFloat(time2.toFixed(3)),
      });
    }

    return { chartData: data, totals: { oneStop: oneStopTotal, twoStop: twoStopTotal } };
  }, [totalLaps, currentStats, pitLoss]);

  const winner = simulationData.totals.oneStop < simulationData.totals.twoStop ? '1-Stop' : '2-Stop';
  const diff = Math.abs(simulationData.totals.oneStop - simulationData.totals.twoStop).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-f1-dark/80 backdrop-blur-sm rounded-xl border border-f1-gray/50 p-6 shadow-xl space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center">
            <Layers className="mr-2 text-f1-red" /> Strategy Config
          </h3>
          
          <div className="space-y-6">
             <div>
                <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">Starting Compound</label>
                <div className="flex space-x-2 bg-black/20 p-1 rounded-lg">
                    {['Soft', 'Medium', 'Hard'].map((c) => (
                        <button
                            key={c}
                            onClick={() => setCompound(c as Compound)}
                            className={`flex-1 py-2 rounded text-xs font-bold border transition-all ${compound === c ? 'bg-f1-gray/50 border-white/20 text-white shadow-lg' : 'bg-transparent border-transparent text-gray-500 hover:text-white'}`}
                        >
                            <span className={`inline-block w-2 h-2 rounded-full mr-2 ${c === 'Soft' ? 'bg-f1-red shadow-[0_0_8px_#FF1801]' : c === 'Medium' ? 'bg-yellow-400 shadow-[0_0_8px_#FACC15]' : 'bg-white shadow-[0_0_8px_white]'}`}></span>
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">Race Distance</label>
              <input 
                type="range" min="20" max="70" value={totalLaps} 
                onChange={(e) => setTotalLaps(parseInt(e.target.value))}
                className="w-full mb-2"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono uppercase">
                  <span>Sprint</span>
                  <span className="text-white text-base font-bold">{totalLaps} Laps</span>
                  <span>Feature</span>
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 uppercase tracking-widest mb-2">Pit Lane Delta</label>
              <input 
                type="range" min="15" max="35" value={pitLoss} 
                onChange={(e) => setPitLoss(parseInt(e.target.value))}
                className="w-full mb-2"
              />
              <div className="text-right font-mono font-bold text-white text-base">{pitLoss}s</div>
            </div>
          </div>

          <div className="bg-black/40 p-5 rounded-lg border border-f1-gray/30 mt-6 relative overflow-hidden">
             {/* Background glow for winner */}
             <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-20 -mr-10 -mt-10 ${winner === '1-Stop' ? 'bg-blue-500' : 'bg-white'}`}></div>
             
             <div className="flex justify-between items-center mb-2 relative z-10">
                 <div className="text-gray-400 text-xs uppercase tracking-widest">Degradation</div>
                 <div className="text-white font-mono">{currentStats.deg}s / lap</div>
             </div>
            <div className="w-full bg-gray-700 h-1.5 rounded-full overflow-hidden mb-5 relative z-10">
                <div className="h-full bg-gradient-to-r from-f1-red to-orange-500" style={{ width: `${(currentStats.deg / 0.3) * 100}%` }}></div>
            </div>

            <div className="text-gray-500 text-[10px] uppercase tracking-widest mb-1">Optimal Strategy</div>
            <div className="text-3xl font-bold text-white mb-1 relative z-10">{winner}</div>
            <div className="text-xs text-gray-400 relative z-10">
                Winning by <span className={parseFloat(diff) < 5 ? "text-yellow-400 font-bold" : "text-green-400 font-bold"}>{diff}s</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 bg-f1-dark/80 backdrop-blur-sm rounded-xl border border-f1-gray/50 p-6 shadow-xl flex flex-col">
           <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
                <h3 className="text-xl font-bold text-white flex items-center">
                    <Timer className="mr-2 text-f1-red" /> Lap Time Evolution
                </h3>
                <div className="flex space-x-6 text-xs font-mono">
                     <div className="flex items-center text-blue-400"><div className="w-3 h-1 bg-blue-400 mr-2 rounded-full"></div> 1-Stop</div>
                     <div className="flex items-center text-white"><div className="w-3 h-1 bg-white mr-2 rounded-full"></div> 2-Stop</div>
                </div>
           </div>
           
           <div className="h-80 w-full flex-1">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={simulationData.chartData} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#2a2a35" vertical={false} />
                 <XAxis 
                    dataKey="lap" 
                    stroke="#6b7280" 
                    tickLine={false}
                    axisLine={false}
                    tick={{fontSize: 12, fill: '#6b7280'}}
                    dy={10}
                 />
                 <YAxis 
                    domain={['auto', 'auto']} 
                    stroke="#6b7280" 
                    width={40}
                    tick={{fontSize: 12, fill: '#6b7280'}}
                    tickLine={false}
                    axisLine={false}
                 />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#0D0D12', borderColor: '#38383F', color: '#fff', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                    itemStyle={{ fontSize: '12px', padding: 0 }}
                    labelStyle={{ marginBottom: '8px', color: '#9ca3af', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                    formatter={(value: number) => [`${value}s`, 'Lap Time']}
                 />
                 <Line 
                    type="monotone" 
                    dataKey="Strategy1" 
                    stroke="#60a5fa" 
                    strokeWidth={3} 
                    dot={false} 
                    activeDot={{ r: 6, strokeWidth: 0, fill: '#60a5fa' }} 
                    animationDuration={1000}
                  />
                 <Line 
                    type="monotone" 
                    dataKey="Strategy2" 
                    stroke="#ffffff" 
                    strokeWidth={3} 
                    dot={false} 
                    activeDot={{ r: 6, strokeWidth: 0, fill: '#ffffff' }} 
                    animationDuration={1000}
                 />
               </LineChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PitStopStrategy;