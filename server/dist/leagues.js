"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSupportedLeagues = getSupportedLeagues;
function getSupportedLeagues() {
    return [
        { code: 'EPL', name: 'Premier League', country: 'England' },
        { code: 'LaLiga', name: 'La Liga', country: 'Spain' },
        { code: 'SerieA', name: 'Serie A', country: 'Italy' },
        { code: 'Bundesliga', name: 'Bundesliga', country: 'Germany' },
        { code: 'Ligue1', name: 'Ligue 1', country: 'France' },
        { code: 'PSL', name: 'DStv Premiership', country: 'South Africa' }
    ];
}
