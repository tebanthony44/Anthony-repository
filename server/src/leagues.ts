export type LeagueCode =
  | 'EPL'
  | 'LaLiga'
  | 'SerieA'
  | 'Bundesliga'
  | 'Ligue1'
  | 'PSL';

export interface League {
  code: LeagueCode;
  name: string;
  country: string;
}

export function getSupportedLeagues(): League[] {
  return [
    { code: 'EPL', name: 'Premier League', country: 'England' },
    { code: 'LaLiga', name: 'La Liga', country: 'Spain' },
    { code: 'SerieA', name: 'Serie A', country: 'Italy' },
    { code: 'Bundesliga', name: 'Bundesliga', country: 'Germany' },
    { code: 'Ligue1', name: 'Ligue 1', country: 'France' },
    { code: 'PSL', name: 'DStv Premiership', country: 'South Africa' }
  ];
}