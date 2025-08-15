"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPredictions = getPredictions;
const demoData_1 = require("./demoData");
const leagues_1 = require("./leagues");
const HOME_ADVANTAGE_ELO = 65;
function logisticExpectedScore(eloDiff) {
    return 1 / (1 + Math.pow(10, -eloDiff / 400));
}
function toThreeWay(pHomeWinNoDraw) {
    // Heuristic draw model based on normalized uncertainty
    const drawFactor = 0.28; // typical draw rate for top leagues ~24-28%
    const pAwayWinNoDraw = 1 - pHomeWinNoDraw;
    const draw = drawFactor * 2 * Math.sqrt(pHomeWinNoDraw * pAwayWinNoDraw);
    const scale = 1 - draw;
    const home = (pHomeWinNoDraw / (pHomeWinNoDraw + pAwayWinNoDraw)) * scale;
    const away = (pAwayWinNoDraw / (pHomeWinNoDraw + pAwayWinNoDraw)) * scale;
    return { home, draw, away };
}
async function getPredictions(params) {
    const supported = new Set((0, leagues_1.getSupportedLeagues)().map(l => l.code));
    const date = params.date ? new Date(params.date) : new Date();
    const leagueFilter = params.league && params.league !== 'ALL' ? params.league : undefined;
    // In demo mode, we just filter demoMatches by league/date (same-day)
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(startOfDay);
    endOfDay.setDate(endOfDay.getDate() + 1);
    const matches = demoData_1.demoMatches.filter(m => {
        if (leagueFilter && m.league !== leagueFilter)
            return false;
        if (!supported.has(m.league))
            return false;
        const k = new Date(m.kickoff).getTime();
        return k >= startOfDay.getTime() && k < endOfDay.getTime();
    });
    const predictions = matches.map(m => {
        const homeRating = demoData_1.teamElo[m.homeTeam] ?? 1500;
        const awayRating = demoData_1.teamElo[m.awayTeam] ?? 1500;
        const pHomeNoDraw = logisticExpectedScore(homeRating + HOME_ADVANTAGE_ELO - awayRating);
        const probs = toThreeWay(pHomeNoDraw);
        const entries = [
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
