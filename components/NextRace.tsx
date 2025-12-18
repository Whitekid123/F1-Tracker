import React, { useEffect, useState } from 'react';
import { Race } from '../types';
import { Clock, MapPin, Calendar, Flag, Bell, ChevronRight } from 'lucide-react';

interface NextRaceProps {
  race: Race | null;
  loading: boolean;
}

const NextRace: React.FC<NextRaceProps> = ({ race, loading }) => {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    if (!race) return;

    const raceDate = new Date(`${race.date}T${race.time}`);
    
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = raceDate.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft(null);
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [race]);

  const downloadIcs = () => {
    if (!race) return;
    
    const raceDate = new Date(`${race.date}T${race.time}`);
    const endDate = new Date(raceDate.getTime() + (2 * 60 * 60 * 1000)); 

    const formatDate = (date: Date) => {
        return date.toISOString().replace(/-|:|\.\d\d\d/g, "");
    };

    const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'BEGIN:VEVENT',
        `DTSTART:${formatDate(raceDate)}`,
        `DTEND:${formatDate(endDate)}`,
        `SUMMARY:F1 ${race.raceName}`,
        `DESCRIPTION:Round ${race.round} - ${race.Circuit.circuitName}`,
        `LOCATION:${race.Circuit.circuitName}, ${race.Circuit.Location.country}`,
        'END:VEVENT',
        'END:VCALENDAR'
    ].join('\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `f1_${race.raceName.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="w-full h-72 bg-f1-dark/50 backdrop-blur rounded-xl animate-pulse border border-f1-gray/50 flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-f1-red border-t-transparent rounded-full animate-spin mb-4"></div>
        <div className="text-gray-400 font-mono text-sm tracking-widest">ESTABLISHING LINK...</div>
      </div>
    );
  }

  if (!race) {
    return (
      <div className="w-full bg-f1-dark rounded-xl p-8 border border-f1-gray/50 text-center">
        <Flag className="mx-auto text-gray-600 mb-4" size={48} />
        <h2 className="text-2xl font-bold text-white mb-2">Season Concluded</h2>
        <p className="text-gray-400">Stand by for next season updates.</p>
      </div>
    );
  }

  const raceDate = new Date(`${race.date}T${race.time}`);
  const nigeriaTime = raceDate.toLocaleTimeString('en-NG', {
    timeZone: 'Africa/Lagos',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  
  const nigeriaDate = raceDate.toLocaleDateString('en-NG', {
      timeZone: 'Africa/Lagos',
      weekday: 'long',
      month: 'long',
      day: 'numeric'
  });

  return (
    <div className="relative rounded-2xl overflow-hidden border border-f1-gray/50 shadow-2xl group">
        {/* Background Layer */}
        <div className="absolute inset-0 bg-f1-dark"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-f1-dark via-f1-dark/95 to-f1-dark/40 z-0"></div>
        <div className={`absolute right-0 top-0 h-full w-2/3 opacity-20 bg-cover bg-center grayscale mix-blend-overlay transition-opacity duration-700 group-hover:opacity-30`} 
             style={{ backgroundImage: `url('https://media.formula1.com/image/upload/f_auto/q_auto/v1677244985/content/dam/fom-website/2018-redesign-assets/Circuit%20maps%2016x9/${race.Circuit.Location.country}_Circuit.png')` }}>
        </div>

      <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row justify-between">
        
        {/* Left Side: Info */}
        <div className="space-y-6 max-w-xl">
          <div>
            <div className="flex items-center space-x-2 mb-3">
                 <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-f1-red text-white">
                    Round {race.round}
                 </span>
                 <span className="text-xs text-f1-red font-bold uppercase tracking-wider animate-pulse">
                    Upcoming
                 </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-none tracking-tight mb-2">
                {race.raceName}
            </h2>
            <div className="flex items-center text-gray-300 font-medium">
              <MapPin size={18} className="mr-2 text-f1-red" />
              <span>{race.Circuit.circuitName}, {race.Circuit.Location.country}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
             <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3 pr-6">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1 flex items-center">
                    <Calendar size={12} className="mr-2" /> Race Day
                </div>
                <div className="text-xl font-bold text-white">{nigeriaDate}</div>
             </div>
             
             <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3 pr-6">
                 <div className="text-[10px] text-gray-400 uppercase tracking-widest mb-1 flex items-center">
                    <Clock size={12} className="mr-2 text-f1-red" /> Lights Out (NG)
                </div>
                <div className="text-xl font-bold text-white font-mono">{nigeriaTime}</div>
             </div>
          </div>

          <button 
                onClick={downloadIcs}
                className="inline-flex items-center space-x-2 text-sm text-gray-400 hover:text-white transition-colors group/btn"
             >
                <div className="p-1.5 rounded-full bg-white/10 group-hover/btn:bg-f1-red transition-colors">
                    <Bell size={14} />
                </div>
                <span>Add to Calendar</span>
                <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
          </button>
        </div>

        {/* Right Side: Timer */}
        <div className="mt-8 md:mt-0 flex flex-col justify-center items-end">
            <div className="bg-black/40 backdrop-blur-md border border-f1-gray/50 rounded-xl p-6 text-center shadow-2xl relative overflow-hidden">
                {/* Red stripe top */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-f1-red to-transparent"></div>
                
                <h3 className="text-xs text-gray-500 uppercase tracking-[0.2em] mb-4">Time To Session</h3>
                
                {timeLeft ? (
                <div className="flex space-x-4">
                    <div className="flex flex-col">
                        <span className="text-4xl md:text-6xl font-bold font-mono text-white leading-none tracking-tighter">{String(timeLeft.days).padStart(2, '0')}</span>
                        <span className="text-[10px] text-gray-600 uppercase font-bold mt-2">Days</span>
                    </div>
                    <span className="text-2xl md:text-4xl text-gray-600 font-mono mt-2">:</span>
                    <div className="flex flex-col">
                        <span className="text-4xl md:text-6xl font-bold font-mono text-white leading-none tracking-tighter">{String(timeLeft.hours).padStart(2, '0')}</span>
                        <span className="text-[10px] text-gray-600 uppercase font-bold mt-2">Hours</span>
                    </div>
                    <span className="text-2xl md:text-4xl text-gray-600 font-mono mt-2">:</span>
                    <div className="flex flex-col">
                        <span className="text-4xl md:text-6xl font-bold font-mono text-white leading-none tracking-tighter">{String(timeLeft.minutes).padStart(2, '0')}</span>
                        <span className="text-[10px] text-gray-600 uppercase font-bold mt-2">Mins</span>
                    </div>
                </div>
                ) : (
                    <div className="text-f1-red font-bold text-2xl animate-pulse px-8 py-4 border border-f1-red rounded">
                        SESSION LIVE
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default NextRace;