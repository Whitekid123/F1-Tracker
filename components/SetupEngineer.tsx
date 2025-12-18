import React, { useState } from 'react';
import { Settings, Droplets, ArrowRight } from 'lucide-react';

const SetupEngineer: React.FC = () => {
    const [trackType, setTrackType] = useState<'Fast' | 'Balanced' | 'Twisty'>('Balanced');
    const [conditions, setConditions] = useState<'Dry' | 'Wet'>('Dry');

    const getSetup = () => {
        let wings, suspense, height, bias;

        if (trackType === 'Fast') {
            wings = conditions === 'Dry' ? 2 : 5; // Low downforce (Monza)
            suspense = 8; // Stiff
            height = 30; // Low
            bias = 54;
        } else if (trackType === 'Twisty') {
            wings = conditions === 'Dry' ? 9 : 11; // High downforce (Monaco)
            suspense = 4; // Soft for curbs
            height = 40;
            bias = 56;
        } else { // Balanced
            wings = conditions === 'Dry' ? 6 : 9;
            suspense = 6;
            height = 35;
            bias = 55;
        }

        // Wet adjustments (Global)
        if (conditions === 'Wet') {
            suspense -= 2; // Softer for traction
            height += 5; // Higher to avoid hydroplaning
            bias -= 1; // More rear bias to avoid lockups
        }

        return { wings, suspense, height, bias };
    };

    const setup = getSetup();

    return (
        <div className="glass-panel rounded-xl p-8 max-w-4xl mx-auto space-y-8 animate-slide-up">
            <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-f1-red/10 rounded-full border border-f1-red/30">
                    <Settings className="text-f1-red" size={24} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-white">Race Setup Engineer</h2>
                    <p className="text-gray-400 text-sm">Configure the car for optimal mechanical grip and aerodynamic efficiency.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Inputs */}
                <div className="space-y-6 md:col-span-1 border-r border-white/10 pr-0 md:pr-6">
                    <div>
                        <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">Track Type</label>
                        <div className="flex flex-col space-y-2">
                            {['Fast', 'Balanced', 'Twisty'].map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTrackType(t as any)}
                                    className={`py-3 px-4 rounded-lg text-sm font-bold border text-left transition-all ${trackType === t
                                            ? 'bg-white/10 border-f1-red text-white'
                                            : 'bg-transparent border-white/5 text-gray-500 hover:bg-white/5'
                                        }`}
                                >
                                    {t === 'Fast' && "High Speed (e.g. Monza)"}
                                    {t === 'Balanced' && "Balanced (e.g. Silverstone)"}
                                    {t === 'Twisty' && "Tight/Street (e.g. Monaco)"}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">Conditions</label>
                        <div className="flex space-x-2">
                            <button
                                onClick={() => setConditions('Dry')}
                                className={`flex-1 py-2 rounded text-sm font-bold border transition-all ${conditions === 'Dry' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-transparent border-gray-700 text-gray-600'}`}
                            >
                                ☀️ Dry
                            </button>
                            <button
                                onClick={() => setConditions('Wet')}
                                className={`flex-1 py-2 rounded text-sm font-bold border transition-all ${conditions === 'Wet' ? 'bg-blue-500/20 border-blue-500 text-blue-500' : 'bg-transparent border-gray-700 text-gray-600'}`}
                            >
                                <Droplets size={14} className="inline mr-2" /> Wet
                            </button>
                        </div>
                    </div>
                </div>

                {/* Output Visualizer */}
                <div className="md:col-span-2 relative">
                    <div className="absolute top-0 right-0 text-[10px] text-gray-600 font-mono border border-gray-800 px-2 py-1 rounded uppercase">Setup Sheet v2.1</div>

                    <div className="grid grid-cols-2 gap-6 mt-4">
                        <div className="bg-black/40 rounded-lg p-5 border border-white/5">
                            <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Aerodynamics</div>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-white">{setup.wings}</span>
                                <span className="text-xs text-gray-500 mb-1">Front/Rear Wing Angle</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-3 overflow-hidden">
                                <div className="h-full bg-f1-red transition-all duration-500" style={{ width: `${(setup.wings / 12) * 100}%` }}></div>
                            </div>
                        </div>

                        <div className="bg-black/40 rounded-lg p-5 border border-white/5">
                            <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Suspension</div>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-white">{setup.suspense}</span>
                                <span className="text-xs text-gray-500 mb-1">Stiffness (1-10)</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-3 overflow-hidden">
                                <div className="h-full bg-yellow-400 transition-all duration-500" style={{ width: `${(setup.suspense / 10) * 100}%` }}></div>
                            </div>
                        </div>

                        <div className="bg-black/40 rounded-lg p-5 border border-white/5">
                            <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Ride Height</div>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-white">{setup.height}<span className="text-sm">mm</span></span>
                                <span className="text-xs text-gray-500 mb-1">Floor Clearance</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-3 overflow-hidden">
                                <div className="h-full bg-green-400 transition-all duration-500" style={{ width: `${(setup.height / 50) * 100}%` }}></div>
                            </div>
                        </div>

                        <div className="bg-black/40 rounded-lg p-5 border border-white/5">
                            <div className="text-gray-400 text-xs uppercase tracking-widest mb-2">Brake Bias</div>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-white">{setup.bias}<span className="text-sm">%</span></span>
                                <span className="text-xs text-gray-500 mb-1">Front Bias</span>
                            </div>
                            <div className="w-full bg-gray-800 h-1.5 rounded-full mt-3 overflow-hidden">
                                <div className="h-full bg-blue-400 transition-all duration-500" style={{ width: `${setup.bias}%` }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between bg-white/5 p-4 rounded-lg">
                        <div className="text-sm text-gray-300">
                            <strong>Engineer's Note:</strong> {trackType === 'Fast' ? 'Prioritizing top speed. Drag reduction is key.' : trackType === 'Twisty' ? 'Maximum downforce required. Sacrifice straight line speed.' : 'Balance of corners and straights.'}
                            {conditions === 'Wet' && ' Softened suspension for wet traction.'}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SetupEngineer;
