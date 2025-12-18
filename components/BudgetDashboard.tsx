import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { CircleDollarSign, AlertTriangle, Wind } from 'lucide-react';

const BudgetDashboard: React.FC = () => {
  const capData = [
    { name: 'Car Design & Build', value: 55000000, color: '#FF1801' },
    { name: 'Race Operations', value: 30000000, color: '#3b82f6' },
    { name: 'R&D / Aero', value: 35000000, color: '#10b981' },
    { name: 'Administration', value: 15000000, color: '#f59e0b' },
  ];

  const atrData = [
    { team: 'Red Bull (1st)', hours: 70, fill: '#1e41ff' },
    { team: 'Mercedes (2nd)', hours: 75, fill: '#00d2be' },
    { team: 'Ferrari (3rd)', hours: 80, fill: '#ff0000' },
    { team: 'McLaren (4th)', hours: 85, fill: '#ff8000' },
    { team: 'Aston (5th)', hours: 90, fill: '#229971' },
    { team: 'Alpine (6th)', hours: 95, fill: '#0090ff' },
    { team: 'Williams (7th)', hours: 100, fill: '#005aff' },
    { team: 'VCARB (8th)', hours: 105, fill: '#6692ff' },
    { team: 'Sauber (9th)', hours: 110, fill: '#52e252' },
    { team: 'Haas (10th)', hours: 115, fill: '#ffffff' },
  ];

  const totalBudget = 135000000;
  const formatMoney = (val: number) => `$${(val / 1000000).toFixed(1)}M`;

  return (
    <div className="space-y-6">
       <div className="bg-gradient-to-r from-f1-dark to-f1-darker rounded-xl border border-f1-gray/50 p-8 shadow-xl flex flex-col md:flex-row items-center justify-between">
            <div>
                <h2 className="text-3xl font-bold text-white mb-2 flex items-center">
                    <CircleDollarSign className="mr-3 text-yellow-500" size={32} />
                    The Cost Cap
                </h2>
                <p className="text-gray-400 max-w-lg">
                    Teams are limited to spending <strong>$135 Million</strong> per season to level the playing field. This includes car development, salaries (excluding drivers/top 3 staff), and transport.
                </p>
            </div>
            <div className="mt-6 md:mt-0 bg-green-900/20 border border-green-500/30 px-6 py-4 rounded-lg text-center">
                <div className="text-sm text-green-400 uppercase tracking-wider mb-1">2025 Budget Limit</div>
                <div className="text-4xl font-mono font-bold text-white">$135,000,000</div>
            </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pie Chart */}
            <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 shadow-xl h-96">
                <h3 className="text-lg font-bold text-white mb-4">Estimated Allocation</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={capData}
                            cx="50%"
                            cy="50%"
                            innerRadius={80}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {capData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip 
                            formatter={(value: number) => formatMoney(value)}
                            contentStyle={{ backgroundColor: '#15151E', borderColor: '#38383F', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            
            {/* ATR Chart */}
            <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 shadow-xl h-96">
                <h3 className="text-lg font-bold text-white mb-2 flex items-center">
                    <Wind size={20} className="mr-2 text-blue-400" />
                    Aerodynamic Testing Handicap (ATR)
                </h3>
                <p className="text-xs text-gray-400 mb-4">Champions get less Wind Tunnel time (70%), while last place gets more (115%) to help them catch up.</p>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={atrData} layout="vertical" margin={{ left: 40 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#38383F" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="team" type="category" width={90} tick={{fontSize: 10, fill: '#9ca3af'}} />
                        <Tooltip 
                            cursor={{fill: 'rgba(255,255,255,0.05)'}}
                            contentStyle={{ backgroundColor: '#15151E', borderColor: '#38383F', color: '#fff' }}
                            formatter={(value: number) => [`${value}%`, 'Testing Allowance']}
                        />
                        <Bar dataKey="hours" radius={[0, 4, 4, 0]} barSize={20}>
                            {atrData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
       </div>

       <div className="bg-f1-dark rounded-xl border border-f1-gray/50 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <AlertTriangle className="mr-2 text-f1-red" size={20} /> Exclusions (Not Counted)
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <li className="flex items-start">
                    <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-300">Driver Salaries (e.g., Verstappen's ~$55M)</span>
                </li>
                    <li className="flex items-start">
                    <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-300">Top 3 Highest Paid Executives</span>
                </li>
                    <li className="flex items-start">
                    <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-300">Marketing & Hospitality costs</span>
                </li>
                    <li className="flex items-start">
                    <span className="w-2 h-2 bg-gray-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-gray-300">Power Unit Development (Separate Cap)</span>
                </li>
            </ul>
        </div>
    </div>
  );
};

export default BudgetDashboard;