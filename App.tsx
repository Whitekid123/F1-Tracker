import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import NextRace from './components/NextRace';
import LastRace from './components/LastRace';
import Standings from './components/Standings';
import CircuitAnalyzer from './components/CircuitAnalyzer';
import WeatherStrategy from './components/WeatherStrategy';
import HeadToHead from './components/HeadToHead';
import PitStopStrategy from './components/PitStopStrategy';
import TechGlossary from './components/TechGlossary';
import BudgetDashboard from './components/BudgetDashboard';
import DragCalculator from './components/DragCalculator';
import SetupEngineer from './components/SetupEngineer';
import { Tab, DriverStanding, ConstructorStanding, Race } from './types';
import { fetchDriverStandings, fetchConstructorStandings, fetchNextRace, fetchLastRace, fetchSeasonSchedule } from './services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('dashboard');
    const [loading, setLoading] = useState(true);

    // Data State
    const [driverStandings, setDriverStandings] = useState<DriverStanding[]>([]);
    const [constructorStandings, setConstructorStandings] = useState<ConstructorStanding[]>([]);
    const [nextRace, setNextRace] = useState<Race | null>(null);
    const [lastRace, setLastRace] = useState<Race | null>(null);
    const [schedule, setSchedule] = useState<Race[]>([]);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                const [drivers, constructors, next, last, season] = await Promise.all([
                    fetchDriverStandings(),
                    fetchConstructorStandings(),
                    fetchNextRace(),
                    fetchLastRace(),
                    fetchSeasonSchedule()
                ]);

                setDriverStandings(drivers);
                setConstructorStandings(constructors);
                setNextRace(next);
                setLastRace(last);
                setSchedule(season);
            } catch (error) {
                console.error("Failed to load initial data", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // Simple Chart Data Prep
    const chartData = driverStandings.slice(0, 5).map(d => ({
        name: d.Driver.code,
        points: parseInt(d.points),
        team: d.Constructors[0]?.name
    }));

    const getTeamColor = (teamName: string) => {
        if (teamName?.includes('Red Bull')) return '#1e41ff';
        if (teamName?.includes('Ferrari')) return '#ff0000';
        if (teamName?.includes('Mercedes')) return '#00d2be';
        if (teamName?.includes('McLaren')) return '#ff8000';
        if (teamName?.includes('Aston')) return '#229971';
        return '#6b7280';
    }

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex flex-col items-center justify-center h-96">
                    <div className="w-16 h-16 border-4 border-f1-red border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-400 animate-pulse">Fetching Telemetry...</p>
                </div>
            );
        }

        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-8 animate-slide-up">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                <NextRace race={nextRace} loading={loading} />
                            </div>
                            <div className="h-full">
                                <LastRace race={lastRace} />
                            </div>
                        </div>

                        {/* Engineering & Strategy Row */}
                        {nextRace && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="h-full">
                                    <CircuitAnalyzer race={nextRace} />
                                </div>
                                <div className="h-full">
                                    <WeatherStrategy
                                        lat={nextRace.Circuit.Location.lat}
                                        long={nextRace.Circuit.Location.long}
                                        raceDate={nextRace.date}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Top 5 Drivers Chart */}
                            <div className="lg:col-span-2 glass-panel rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-6 flex items-center">
                                    <span className="w-2 h-6 bg-f1-red mr-3 rounded-sm"></span>
                                    Championship Leaders
                                </h3>
                                <div className="h-64 w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={chartData} layout="vertical" margin={{ left: 0 }}>
                                            <XAxis type="number" hide />
                                            <YAxis dataKey="name" type="category" stroke="#9ca3af" tick={{ fill: '#9ca3af' }} width={40} />
                                            <Tooltip
                                                contentStyle={{ backgroundColor: '#15151E', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }}
                                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                            />
                                            <Bar dataKey="points" radius={[0, 4, 4, 0]} barSize={32}>
                                                {chartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={getTeamColor(entry.team)} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Mini Constructor List */}
                            <div className="glass-panel rounded-xl p-6">
                                <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                                    <span className="w-2 h-6 bg-f1-red mr-3 rounded-sm"></span>
                                    Top Teams
                                </h3>
                                <div className="space-y-4">
                                    {constructorStandings.slice(0, 5).map((c, i) => (
                                        <div key={c.Constructor.constructorId} className="flex items-center justify-between group cursor-default p-2 rounded hover:bg-white/5 transition-colors">
                                            <div className="flex items-center">
                                                <span className="text-gray-500 font-mono w-6">{i + 1}</span>
                                                <span className="font-semibold text-white group-hover:text-f1-red transition-colors">{c.Constructor.name}</span>
                                            </div>
                                            <span className="font-mono font-bold text-gray-300">{c.points} <span className="text-xs font-sans font-normal text-gray-600">PTS</span></span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Standings drivers={driverStandings.slice(0, 10)} constructors={[]} type="drivers" />
                        </div>
                    </div>
                );

            case 'compare':
                return <HeadToHead drivers={driverStandings} />;

            case 'strategy':
                return <PitStopStrategy />;

            case 'tech':
                return <TechGlossary />;

            case 'budget':
                return <BudgetDashboard />;

            case 'drivers':
                return <Standings drivers={driverStandings} constructors={[]} type="drivers" />;

            case 'constructors':
                return <Standings drivers={[]} constructors={constructorStandings} type="constructors" />;

            case 'schedule':
                return (
                    <div className="glass-panel rounded-xl overflow-hidden shadow-2xl animate-slide-up">
                        <div className="p-6 border-b border-f1-gray/50 flex justify-between items-center">
                            <h2 className="text-xl font-bold">2025 Season Schedule</h2>
                            <span className="text-xs font-mono text-gray-500">PROVISIONAL</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-white/5 text-xs uppercase text-gray-400">
                                    <tr>
                                        <th className="p-4 font-semibold tracking-wider">Round</th>
                                        <th className="p-4 font-semibold tracking-wider">Grand Prix</th>
                                        <th className="p-4 font-semibold tracking-wider">Circuit</th>
                                        <th className="p-4 font-semibold tracking-wider">Date</th>
                                        <th className="p-4 font-semibold tracking-wider">Time (NG)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-f1-gray/30 text-sm">
                                    {schedule.map((race) => {
                                        const isNext = nextRace?.round === race.round;
                                        const raceDate = new Date(`${race.date}T${race.time}`);

                                        return (
                                            <tr key={race.round} className={`hover:bg-white/5 transition-colors ${isNext ? 'bg-f1-red/10 border-l-4 border-f1-red relative' : ''}`}>
                                                <td className="p-4 font-mono text-gray-400">{race.round}</td>
                                                <td className="p-4 font-bold text-white flex items-center">
                                                    {isNext && <span className="mr-2 inline-flex h-2 w-2 rounded-full bg-f1-red animate-pulse"></span>}
                                                    {race.raceName}
                                                </td>
                                                <td className="p-4 text-gray-300">{race.Circuit.circuitName}</td>
                                                <td className="p-4 text-gray-300 whitespace-nowrap">{raceDate.toLocaleDateString()}</td>
                                                <td className="p-4 font-mono text-gray-400">
                                                    {raceDate.toLocaleTimeString('en-NG', { timeZone: 'Africa/Lagos', hour: '2-digit', minute: '2-digit' })}
                                                </td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );

            case 'calculator':
                return <DragCalculator />;

            case 'setup':
                return <SetupEngineer />;

            default:
                return null;
        }
    };

    return (
        <Layout activeTab={activeTab} onTabChange={setActiveTab}>
            <div className="mb-6 flex justify-between items-end animate-slide-up">
                <div>
                    <h2 className="text-3xl font-bold text-white capitalize tracking-tighter">
                        {activeTab === 'compare' ? 'Driver Comparison' :
                            activeTab === 'strategy' ? 'Race Strategy' :
                                activeTab === 'tech' ? 'Technical Glossary' :
                                    activeTab === 'budget' ? 'Financial Dashboard' :
                                        activeTab === 'calculator' ? 'Aerodynamics Lab' :
                                            activeTab === 'dashboard' ? 'Mission Control' :
                                                activeTab === 'setup' ? 'Race Engineering' :
                                                    activeTab}
                    </h2>
                    <p className="text-gray-400 text-sm mt-1 border-l-2 border-f1-red pl-3 ml-1">
                        {activeTab === 'compare' ? 'Head-to-head performance analysis.' :
                            activeTab === 'strategy' ? 'Calculate the optimal pit stop window.' :
                                activeTab === 'tech' ? 'Visualizing complex F1 terminology.' :
                                    activeTab === 'budget' ? 'Tracking the $135M Cost Cap.' :
                                        activeTab === 'calculator' ? 'Simulate drag, downforce, and power requirements.' :
                                            activeTab === 'setup' ? 'Optimize car configuration for track conditions.' :
                                                'Real-time telemetry and championship intelligence.'}
                    </p>
                </div>
                {nextRace && activeTab !== 'dashboard' && (
                    <div className="hidden md:flex items-center text-xs text-gray-400 glass px-4 py-2 rounded-full">
                        <AlertCircle size={14} className="mr-2 text-f1-red" />
                        Next GP: <span className="text-white font-bold ml-1">{nextRace.raceName}</span>
                    </div>
                )}
            </div>
            {renderContent()}
        </Layout>
    );
};

export default App;