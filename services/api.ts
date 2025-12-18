import { MRData, DriverStanding, ConstructorStanding, Race, WeatherData } from '../types';

// Using Jolpica mirror for reliable HTTPS access to Ergast data
const BASE_URL = 'https://api.jolpi.ca/ergast/f1/current';

export const fetchDriverStandings = async (): Promise<DriverStanding[]> => {
  try {
    const response = await fetch(`${BASE_URL}/driverStandings.json`);
    if (!response.ok) throw new Error('Failed to fetch driver standings');
    const data: MRData<any> = await response.json();
    return data.MRData.StandingsTable?.StandingsLists[0]?.DriverStandings || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchConstructorStandings = async (): Promise<ConstructorStanding[]> => {
  try {
    const response = await fetch(`${BASE_URL}/constructorStandings.json`);
    if (!response.ok) throw new Error('Failed to fetch constructor standings');
    const data: MRData<any> = await response.json();
    return data.MRData.StandingsTable?.StandingsLists[0]?.ConstructorStandings || [];
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const fetchNextRace = async (): Promise<Race | null> => {
  try {
    const response = await fetch(`${BASE_URL}/next.json`);
    if (!response.ok) throw new Error('Failed to fetch next race');
    const data: MRData<any> = await response.json();
    return data.MRData.RaceTable?.Races[0] || null;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const fetchLastRace = async (): Promise<Race | null> => {
  try {
    const response = await fetch(`${BASE_URL}/last.json`);
    if (!response.ok) throw new Error('Failed to fetch last race');
    const data: MRData<any> = await response.json();
    return data.MRData.RaceTable?.Races[0] || null;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const fetchSeasonSchedule = async (): Promise<Race[]> => {
    try {
        const response = await fetch(`${BASE_URL}.json`);
        if (!response.ok) throw new Error('Failed to fetch schedule');
        const data: MRData<any> = await response.json();
        return data.MRData.RaceTable?.Races || [];
      } catch (error) {
        console.error(error);
        return [];
      }
};

export const fetchTrackWeather = async (lat: string, long: string): Promise<WeatherData | null> => {
  try {
    // Using Open-Meteo API (free, no key required)
    // Fetching current weather as a proxy for track conditions
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,precipitation,wind_speed_10m,weather_code&hourly=precipitation_probability`
    );
    
    if (!response.ok) throw new Error('Failed to fetch weather');
    
    const data = await response.json();
    
    // Get max precip probability from next 24h as a rough estimate for "weekend" if close, 
    // or just current if simplifed. Let's use current + a probability check.
    const precipProb = data.hourly?.precipitation_probability?.[0] || 0;

    return {
      temperature: data.current.temperature_2m,
      precipitation_prob: precipProb,
      wind_speed: data.current.wind_speed_10m,
      condition_code: data.current.weather_code
    };
  } catch (error) {
    console.error("Weather fetch failed", error);
    return null;
  }
};