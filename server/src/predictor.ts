import { demoMatches, teamElo } from './demoData';
import { getSupportedLeagues, LeagueCode } from './leagues';

export interface PredictionRequest {
  date?: string;
  league?: string; // code
}

export interface MatchPrediction {
  id: string;
  league: LeagueCode;
  kickoff: string;
  homeTeam: string;
  awayTeam: string;
  probabilities: {
    home: number;
    draw: number;
    away: number;
  };
  tip: {
    market: '1X2';
    selection: 'Home' | 'Draw' | 'Away';
    confidence: number;
  };
}

const HOME_ADVANTAGE_ELO = 65;

function logisticExpectedScore(eloDiff: number): number {
  return 1 / (1 + Math.pow(10, -eloDiff / 400));
}

function toThreeWay(pHomeWinNoDraw: number): { home: number; draw: number; away: number } {
  // Heuristic draw model based on normalized uncertainty
  const drawFactor = 0.28; // typical draw rate for top leagues ~24-28%
  const pAwayWinNoDraw = 1 - pHomeWinNoDraw;
  const draw = drawFactor * 2 * Math.sqrt(pHomeWinNoDraw * pAwayWinNoDraw);
  const scale = 1 - draw;
  const home = (pHomeWinNoDraw / (pHomeWinNoDraw + pAwayWinNoDraw)) * scale;
  const away = (pAwayWinNoDraw / (pHomeWinNoDraw + pAwayWinNoDraw)) * scale;
  return { home, draw, away };
}

export async function getPredictions(params: PredictionRequest): Promise<{ matches: MatchPrediction[]; source: string }> {
  const supported = new Set(getSupportedLeagues().map(l => l.code));
  const date = params.date ? new Date(params.date) : new Date();
  const leagueFilter = params.league && params.league !== 'ALL' ? (params.league as LeagueCode) : undefined;

  // In demo mode, we just filter demoMatches by league/date (same-day)
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(startOfDay);
  endOfDay.setDate(endOfDay.getDate() + 1);

  const matches = demoMatches.filter(m => {
    if (leagueFilter && m.league !== leagueFilter) return false;
    if (!supported.has(m.league)) return false;
    const k = new Date(m.kickoff).getTime();
    return k >= startOfDay.getTime() && k < endOfDay.getTime();
  });

  const predictions: MatchPrediction[] = matches.map(m => {
    const homeRating = teamElo[m.homeTeam] ?? 1500;
    const awayRating = teamElo[m.awayTeam] ?? 1500;
    const pHomeNoDraw = logisticExpectedScore(homeRating + HOME_ADVANTAGE_ELO - awayRating);
    const probs = toThreeWay(pHomeNoDraw);
    const entries: Array<{ key: 'Home' | 'Draw' | 'Away'; value: number }> = [
      { key: 'Home', value: probs.home },
      { key: 'Draw', value: probs.draw },
      { key: 'Away', value: probs.away },
    ];
    const best = entries.sort((a, b) => b.value - a.value)[0];
    return {
      id: m.id,
      league: m.league,
      kickoff: m.kickoff,
      homeTeam: m.homeTeam,
      awayTeam: m.awayTeam,
      probabilities: probs,
      tip: {
        market: '1X2',
        selection: best.key,
        confidence: best.value,
      },
    };
  });

  return { matches: predictions, source: 'demo' };
}