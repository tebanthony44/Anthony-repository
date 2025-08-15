import { LeagueCode } from './leagues';

export interface DemoMatch {
  id: string;
  league: LeagueCode;
  kickoff: string; // ISO datetime
  homeTeam: string;
  awayTeam: string;
}

export const demoMatches: DemoMatch[] = [
  // EPL
  { id: 'EPL-1', league: 'EPL', kickoff: new Date().toISOString(), homeTeam: 'Manchester City', awayTeam: 'Arsenal' },
  { id: 'EPL-2', league: 'EPL', kickoff: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), homeTeam: 'Liverpool', awayTeam: 'Chelsea' },
  // LaLiga
  { id: 'LaLiga-1', league: 'LaLiga', kickoff: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(), homeTeam: 'Real Madrid', awayTeam: 'Barcelona' },
  { id: 'LaLiga-2', league: 'LaLiga', kickoff: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString(), homeTeam: 'Atletico Madrid', awayTeam: 'Sevilla' },
  // Serie A
  { id: 'SerieA-1', league: 'SerieA', kickoff: new Date(Date.now() + 8 * 60 * 60 * 1000).toISOString(), homeTeam: 'Inter', awayTeam: 'Juventus' },
  { id: 'SerieA-2', league: 'SerieA', kickoff: new Date(Date.now() + 10 * 60 * 60 * 1000).toISOString(), homeTeam: 'AC Milan', awayTeam: 'Napoli' },
  // Bundesliga
  { id: 'Bundesliga-1', league: 'Bundesliga', kickoff: new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString(), homeTeam: 'Bayer Leverkusen', awayTeam: 'Bayern Munich' },
  { id: 'Bundesliga-2', league: 'Bundesliga', kickoff: new Date(Date.now() + 14 * 60 * 60 * 1000).toISOString(), homeTeam: 'Borussia Dortmund', awayTeam: 'RB Leipzig' },
  // Ligue 1
  { id: 'Ligue1-1', league: 'Ligue1', kickoff: new Date(Date.now() + 16 * 60 * 60 * 1000).toISOString(), homeTeam: 'Paris Saint-Germain', awayTeam: 'Monaco' },
  { id: 'Ligue1-2', league: 'Ligue1', kickoff: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(), homeTeam: 'Lille', awayTeam: 'Marseille' },
  // South Africa PSL
  { id: 'PSL-1', league: 'PSL', kickoff: new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString(), homeTeam: 'Mamelodi Sundowns', awayTeam: 'Kaizer Chiefs' },
  { id: 'PSL-2', league: 'PSL', kickoff: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(), homeTeam: 'Orlando Pirates', awayTeam: 'SuperSport United' }
];

export const teamElo: Record<string, number> = {
  // EPL
  'Manchester City': 1950,
  'Arsenal': 1840,
  'Liverpool': 1870,
  'Chelsea': 1700,
  'Manchester United': 1720,
  'Tottenham Hotspur': 1750,
  // LaLiga
  'Real Madrid': 1900,
  'Barcelona': 1880,
  'Atletico Madrid': 1800,
  'Sevilla': 1680,
  // Serie A
  'Inter': 1860,
  'Juventus': 1800,
  'AC Milan': 1780,
  'Napoli': 1820,
  // Bundesliga
  'Bayern Munich': 1900,
  'Borussia Dortmund': 1780,
  'RB Leipzig': 1760,
  'Bayer Leverkusen': 1820,
  // Ligue 1
  'Paris Saint-Germain': 1880,
  'Monaco': 1720,
  'Marseille': 1700,
  'Lille': 1680,
  // PSL
  'Mamelodi Sundowns': 1760,
  'Kaizer Chiefs': 1620,
  'Orlando Pirates': 1640,
  'SuperSport United': 1600,
};