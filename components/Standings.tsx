import React from 'react';
import { DriverStanding, ConstructorStanding } from '../types';
import { Trophy, Users, Shield, Medal } from 'lucide-react';

interface StandingsProps {
  drivers: DriverStanding[];
  constructors: ConstructorStanding[];
  type: 'drivers' | 'constructors';
}

const Standings: React.FC<StandingsProps> = ({ drivers, constructors, type }) => {
  
  const getPositionStyle = (pos: string) => {
      switch(pos) {
          case '1': return 'text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)] scale-110';
          case '2': return 'text-gray-300 drop-shadow-[0_0_8px_rgba(209,213,219,0.5)] scale-105';
          case '3': return 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.5)] scale-105';
          default: return 'text-gray-500';
      }
  };

  const getTeamColor = (name: string) => {
      if (name.includes('Red Bull')) return 'bg-[#3671C6]';
      if (name.includes('Ferrari')) return 'bg-[#F91536]';
      if (name.includes('Mercedes')) return 'bg-[#6CD3BF]';
      if (name.includes('McLaren')) return 'bg-[#F58020]';
      if (name.includes('Aston')) return 'bg-[#229971]';
      if (name.includes('Alpine')) return 'bg-[#0093CC]';
      if (name.includes('Williams')) return 'bg-[#64C4FF]';
      if (name.includes('Haas')) return 'bg-[#B6BABD]';
      if (name.includes('Kick') || name.includes('Sauber')) return 'bg-[#52E252]';
      return 'bg-white';
  };

  if (type === 'drivers') {
    return (
      <div className="overflow-hidden rounded-xl border border-f1-gray/50 bg-f1-dark/80 backdrop-blur-sm shadow-xl">
        <div className="p-5 border-b border-f1-gray/50 flex justify-between items-center bg-black/20">
            <h3 className="text-lg font-bold flex items-center text-white">
                <Users className="mr-3 text-f1-red" size={22} /> 
                Driver Championship
            </h3>
            <span className="text-[10px] uppercase tracking-widest bg-f1-gray/50 px-3 py-1 rounded-full text-gray-300 font-bold">2025 Season</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-500 text-xs uppercase tracking-wider bg-black/40">
                <th className="p-4 font-semibold w-16 text-center">Pos</th>
                <th className="p-4 font-semibold">Driver</th>
                <th className="p-4 font-semibold hidden md:table-cell">Team</th>
                <th className="p-4 font-semibold text-center">Wins</th>
                <th className="p-4 font-semibold text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-f1-gray/20 text-sm">
              {drivers.map((driver) => (
                <tr key={driver.Driver.driverId} className="hover:bg-white/5 transition-colors group relative">
                  <td className={`p-4 font-mono font-bold text-center text-lg ${getPositionStyle(driver.position)}`}>
                     {driver.position}
                  </td>
                  <td className="p-4 relative">
                    {/* Team Color Strip */}
                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r ${getTeamColor(driver.Constructors[0]?.name)}`}></div>
                    
                    <div className="pl-3">
                        <div className="font-bold text-white text-base group-hover:text-f1-red transition-colors">
                            {driver.Driver.givenName} <span className="uppercase">{driver.Driver.familyName}</span>
                        </div>
                        <div className="text-xs text-gray-500 md:hidden mt-0.5 font-medium">{driver.Constructors[0]?.name}</div>
                    </div>
                  </td>
                  <td className="p-4 text-gray-300 hidden md:table-cell font-medium">{driver.Constructors[0]?.name}</td>
                  <td className="p-4 text-center text-gray-400 font-mono">
                      {parseInt(driver.wins) > 0 ? <span className="text-white font-bold">{driver.wins}</span> : '-'}
                  </td>
                  <td className="p-4 text-right">
                      <span className="bg-f1-gray/20 border border-f1-gray/30 px-3 py-1 rounded font-mono font-bold text-white group-hover:border-f1-red/50 transition-colors">
                        {driver.points}
                      </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-f1-gray/50 bg-f1-dark/80 backdrop-blur-sm shadow-xl">
        <div className="p-5 border-b border-f1-gray/50 flex justify-between items-center bg-black/20">
            <h3 className="text-lg font-bold flex items-center text-white">
                <Shield className="mr-3 text-f1-red" size={22} /> 
                Constructor Championship
            </h3>
        </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-xs uppercase tracking-wider bg-black/40">
              <th className="p-4 font-semibold w-16 text-center">Pos</th>
              <th className="p-4 font-semibold">Team</th>
              <th className="p-4 font-semibold text-center">Wins</th>
              <th className="p-4 font-semibold text-right">Points</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-f1-gray/20 text-sm">
            {constructors.map((constructor) => (
              <tr key={constructor.Constructor.constructorId} className="hover:bg-white/5 transition-colors group relative">
                <td className={`p-4 font-mono font-bold text-center text-lg ${getPositionStyle(constructor.position)}`}>
                     {constructor.position}
                </td>
                <td className="p-4 relative">
                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r ${getTeamColor(constructor.Constructor.name)}`}></div>
                     <div className="pl-3 font-bold text-white text-base uppercase tracking-wide group-hover:text-f1-red transition-colors">
                        {constructor.Constructor.name}
                    </div>
                </td>
                <td className="p-4 text-center text-gray-400 font-mono">
                     {parseInt(constructor.wins) > 0 ? <span className="text-white font-bold">{constructor.wins}</span> : '-'}
                </td>
                <td className="p-4 text-right">
                    <span className="bg-f1-gray/20 border border-f1-gray/30 px-3 py-1 rounded font-mono font-bold text-white group-hover:border-f1-red/50 transition-colors">
                        {constructor.points}
                    </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Standings;