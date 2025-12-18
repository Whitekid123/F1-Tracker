import React from 'react';
import { Race } from '../types';
import { Trophy, Flag } from 'lucide-react';

interface LastRaceProps {
    race: Race | null;
}

const LastRace: React.FC<LastRaceProps> = ({ race }) => {
    if (!race) return null;

    // Ergast API structure for results usually includes the Results array
    // but our simplified Race type in 'types.ts' might not have it defined yet.
    // We'll assume the API returns it and we might need to cast or updated types.
    // For now I'll just try to access it safely.
    const results = race.Results || [];
    const winner = results[0];
    const second = results[1];
    const third = results[2];

    if (!winner) return null;

    return (
        <div className="glass rounded-xl p-6 border border-f1-gray/50 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Flag size={64} />
            </div>

            <div className="flex items-center space-x-2 mb-4">
                <span className="w-1.5 h-1.5 bg-f1-red rounded-full animate-pulse"></span>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Previous GP Result</h3>
            </div>

            <div className="mb-4">
                <h2 className="text-xl font-bold text-white leading-tight">{race.raceName}</h2>
                <p className="text-sm text-gray-500">{race.Circuit.circuitName}</p>
            </div>

            <div className="space-y-3">
                {/* Winner */}
                <div className="flex items-center justify-between bg-white/5 p-2 rounded border border-white/5">
                    <div className="flex items-center space-x-3">
                        <span className="text-yellow-400 font-bold w-4">1</span>
                        <div>
                            <div className="font-bold text-white text-sm">{winner.Driver.familyName}</div>
                            <div className="text-[10px] text-gray-500">{winner.Constructor.name}</div>
                        </div>
                    </div>
                    <Trophy size={14} className="text-yellow-400" />
                </div>

                {/* Second */}
                {second && (
                    <div className="flex items-center justify-between p-2 rounded hover:bg-white/5 transition-colors">
                        <div className="flex items-center space-x-3">
                            <span className="text-gray-400 font-bold w-4">2</span>
                            <div>
                                <div className="font-medium text-gray-300 text-sm">{second.Driver.familyName}</div>
                                <div className="text-[10px] text-gray-600">{second.Constructor.name}</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Third */}
                {third && (
                    <div className="flex items-center justify-between p-2 rounded hover:bg-white/5 transition-colors">
                        <div className="flex items-center space-x-3">
                            <span className="text-orange-700 font-bold w-4">3</span>
                            <div>
                                <div className="font-medium text-gray-300 text-sm">{third.Driver.familyName}</div>
                                <div className="text-[10px] text-gray-600">{third.Constructor.name}</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default LastRace;
