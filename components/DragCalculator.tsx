import React, { useState, useEffect } from 'react';
import { Wind, Gauge, Box, Settings, Zap } from 'lucide-react';

const DragCalculator: React.FC = () => {
    const [speed, setSpeed] = useState(300); // km/h
    const [cd, setCd] = useState(0.9); // F1 car approx
    const [area, setArea] = useState(1.6); // Frontal area m^2
    const [rho, setRho] = useState(1.225); // Air density kg/m^3

    const [force, setForce] = useState(0);
    const [power, setPower] = useState(0);

    const calculate = () => {
        const v = speed / 3.6; // Convert to m/s
        const f = 0.5 * rho * cd * area * (v * v);
        const p = (f * v) / 745.7; // Convert Watts to HP
        setForce(f);
        setPower(p);
    };

    useEffect(() => {
        calculate();
    }, [speed, cd, area, rho]);

    const presets = [
        { name: 'F1 2024', cd: 1.0, area: 1.6 },
        { name: 'F1 DRS Open', cd: 0.7, area: 1.6 },
        { name: 'Hypercar', cd: 0.35, area: 1.9 },
        { name: 'Sedan', cd: 0.28, area: 2.2 },
        { name: 'Truck', cd: 0.65, area: 8.0 },
    ];

    return (
        <div className="glass-panel rounded-xl p-8 max-w-4xl mx-auto space-y-8 animate-slide-up">
            <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-f1-red/10 rounded-full border border-f1-red/30">
                    <Wind className="text-f1-red" size={24} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Aerodynamic Drag</h2>
                    <p className="text-gray-400 text-sm">Calculate air resistance and power requirements.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Inputs */}
                <div className="space-y-8">
                    {/* Speed Input */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2">
                                <Gauge size={14} /> Velocity
                            </label>
                            <span className="text-white font-mono font-bold">{speed} <span className="text-xs text-gray-500">km/h</span></span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="400"
                            value={speed}
                            onChange={(e) => setSpeed(Number(e.target.value))}
                            className="w-full h-2 bg-f1-gray/30 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Cd Input */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2">
                                <Wind size={14} /> Drag Coefficient (Cd)
                            </label>
                            <span className="text-white font-mono font-bold">{cd.toFixed(2)}</span>
                        </div>
                        <input
                            type="range"
                            min="0.1"
                            max="1.5"
                            step="0.01"
                            value={cd}
                            onChange={(e) => setCd(Number(e.target.value))}
                            className="w-full h-2 bg-f1-gray/30 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Area Input */}
                    <div>
                        <div className="flex justify-between mb-2">
                            <label className="text-sm text-gray-400 flex items-center gap-2">
                                <Box size={14} /> Frontal Area (m²)
                            </label>
                            <span className="text-white font-mono font-bold">{area.toFixed(2)}</span>
                        </div>
                        <input
                            type="range"
                            min="0.5"
                            max="10"
                            step="0.1"
                            value={area}
                            onChange={(e) => setArea(Number(e.target.value))}
                            className="w-full h-2 bg-f1-gray/30 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>

                    {/* Presets */}
                    <div>
                        <label className="text-xs text-gray-500 uppercase tracking-widest mb-3 block">Quick Presets</label>
                        <div className="flex flex-wrap gap-2">
                            {presets.map(p => (
                                <button
                                    key={p.name}
                                    onClick={() => { setCd(p.cd); setArea(p.area); }}
                                    className="px-3 py-1 bg-f1-gray/20 hover:bg-f1-red hover:text-white rounded text-xs text-gray-400 border border-transparent hover:border-f1-red/50 transition-all font-mono"
                                >
                                    {p.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Results Visualizer */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-f1-red/5 to-transparent rounded-2xl"></div>
                    <div className="relative glass rounded-2xl p-6 h-full flex flex-col justify-center space-y-8 border border-f1-red/20 shadow-[0_0_30px_rgba(255,24,1,0.05)]">

                        <div className="text-center space-y-2">
                            <div className="text-sm text-gray-400 uppercase tracking-widest">Drag Force</div>
                            <div className="text-5xl md:text-6xl font-bold text-white font-mono tracking-tighter">
                                {Math.round(force).toLocaleString()}
                                <span className="text-lg text-f1-red ml-2">N</span>
                            </div>
                        </div>

                        <div className="text-center space-y-2">
                            <div className="text-sm text-gray-400 uppercase tracking-widest flex items-center justify-center gap-2">
                                <Zap size={14} className="text-yellow-400" /> Power Required
                            </div>
                            <div className="text-4xl md:text-5xl font-bold text-white font-mono tracking-tighter opacity-80">
                                {Math.round(power).toLocaleString()}
                                <span className="text-lg text-gray-500 ml-2">HP</span>
                            </div>
                            <div className="text-xs text-gray-600 mt-2">
                                To maintain {speed} km/h
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default DragCalculator;
