const { getPredictions } = require('/workspace/server/dist/predictor.js');

(async () => {
	const { matches } = await getPredictions({});
	const out = matches.map(m => ({
		id: m.id,
		match: `${m.homeTeam} vs ${m.awayTeam}`,
		kickoff: m.kickoff,
		league: m.league,
		H: +(m.probabilities.home * 100).toFixed(1),
		D: +(m.probabilities.draw * 100).toFixed(1),
		A: +(m.probabilities.away * 100).toFixed(1),
		pick: m.tip.selection,
		confidence: +(m.tip.confidence * 100).toFixed(1)
	}));
	console.log(JSON.stringify(out, null, 2));
})();