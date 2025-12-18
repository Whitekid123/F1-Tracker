import React, { useState } from 'react';
import { DriverStanding } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Swords } from 'lucide-react';

interface HeadToHeadProps {
  drivers: DriverStanding[];
}

const HeadToHead: React.FC<HeadToHeadProps> = ({ drivers }) => {
  const [driver1Id, setDriver1Id] = useState<string>(drivers[0]?.Driver.driverId || '');
  const [driver2Id, setDriver2Id] = useState<string>(drivers[1]?.Driver.driverId || '');

  const d1 = drivers.find(d => d.Driver.driverId === driver1Id);
  const d2 = drivers.find(d => d.Driver.driverId === driver2Id);

  if (!d1 || !d2) return <div className="p-8 text-center text-gray-400">Insufficient data for comparison</div>;

  // Comparison Data
  const statsData = [
    { metric: 'Points', [d1.Driver.code]: parseInt(d1.points), [d2.Driver.code]: parseInt(d2.points) },
    { metric: 'Wins', [d1.Driver.code]: parseInt(d1.wins) * 25, [d2.Driver.code]: parseInt(d2.wins) * 25 }, // Weighted for visual
    { metric: 'Rank', [d1.Driver.code]: 20 - parseInt(d1.position), [d2.Driver.code]: 20 - parseInt(d2.position) }, // Inverted so higher is better
  ];

  return (
    <div className="space-y-6">
      <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 space-y-4 md:space-y-0">
            {/* Driver 1 Selector */}
            <div className="w-full md:w-1/3 text-center md:text-left">
                <label className="block text-xs text-gray-500 uppercase mb-2">Driver A</label>
                <select 
                    value={driver1Id}
                    onChange={(e) => setDriver1Id(e.target.value)}
                    className="w-full bg-f1-darker border border-f1-gray/50 rounded p-3 text-white focus:border-f1-red outline-none"
                >
                    {drivers.map(d => (
                        <option key={d.Driver.driverId} value={d.Driver.driverId}>
                            {d.Driver.givenName} {d.Driver.familyName}
                        </option>
                    ))}
                </select>
                <div className="mt-4 flex items-center justify-center md:justify-start">
                    <div className="text-4xl font-bold text-white mr-3">{d1.Driver.code}</div>
                    <div className="text-sm text-gray-400">{d1.Constructors[0]?.name}</div>
                </div>
            </div>

            <div className="flex items-center justify-center">
                <div className="bg-f1-darker p-3 rounded-full border border-f1-gray/50">
                    <Swords className="text-f1-red" size={32} />
                </div>
            </div>

            {/* Driver 2 Selector */}
            <div className="w-full md:w-1/3 text-center md:text-right">
                <label className="block text-xs text-gray-500 uppercase mb-2">Driver B</label>
                <select 
                    value={driver2Id}
                    onChange={(e) => setDriver2Id(e.target.value)}
                    className="w-full bg-f1-darker border border-f1-gray/50 rounded p-3 text-white focus:border-f1-red outline-none text-right"
                >
                    {drivers.map(d => (
                        <option key={d.Driver.driverId} value={d.Driver.driverId}>
                            {d.Driver.givenName} {d.Driver.familyName}
                        </option>
                    ))}
                </select>
                <div className="mt-4 flex items-center justify-center md:justify-end">
                     <div className="text-sm text-gray-400 mr-3">{d2.Constructors[0]?.name}</div>
                    <div className="text-4xl font-bold text-f1-red">{d2.Driver.code}</div>
                </div>
            </div>
        </div>

        <div className="h-80 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statsData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis dataKey="metric" stroke="#6b7280" />
                    <YAxis hide />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#15151E', borderColor: '#38383F', color: '#fff' }}
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    />
                    <Legend />
                    <Bar dataKey={d1.Driver.code} fill="#fff" name={d1.Driver.familyName} radius={[4, 4, 0, 0]} />
                    <Bar dataKey={d2.Driver.code} fill="#FF1801" name={d2.Driver.familyName} radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-gray-500 mt-4">*Wins scaled for visibility. Rank inverted (higher is better).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 flex flex-col items-center justify-center">
             <div className="text-gray-400 text-sm uppercase tracking-wider mb-2">Championship Points</div>
             <div className="flex items-end space-x-4">
                <div className="text-center">
                    <span className="block text-3xl font-bold text-white">{d1.points}</span>
                    <span className="text-xs text-gray-500">{d1.Driver.code}</span>
                </div>
                <div className="text-gray-600 font-bold mb-2">VS</div>
                <div className="text-center">
                    <span className="block text-3xl font-bold text-f1-red">{d2.points}</span>
                    <span className="text-xs text-gray-500">{d2.Driver.code}</span>
                </div>
             </div>
        </div>
         <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 flex flex-col items-center justify-center">
             <div className="text-gray-400 text-sm uppercase tracking-wider mb-2">Season Wins</div>
             <div className="flex items-end space-x-4">
                <div className="text-center">
                    <span className="block text-3xl font-bold text-white">{d1.wins}</span>
                    <span className="text-xs text-gray-500">{d1.Driver.code}</span>
                </div>
                 <div className="text-gray-600 font-bold mb-2">VS</div>
                <div className="text-center">
                    <span className="block text-3xl font-bold text-f1-red">{d2.wins}</span>
                    <span className="text-xs text-gray-500">{d2.Driver.code}</span>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default HeadToHead;