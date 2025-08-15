import { useEffect, useMemo, useState } from 'react';

interface League {
	code: string;
	name: string;
	country: string;
}

interface Probabilities { home: number; draw: number; away: number }

interface MatchPrediction {
	id: string;
	league: string;
	kickoff: string;
	homeTeam: string;
	awayTeam: string;
	probabilities: Probabilities;
	tip: { market: '1X2'; selection: 'Home' | 'Draw' | 'Away'; confidence: number };
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function formatPct(n: number) {
	return `${Math.round(n * 100)}%`;
}

function classForTip(sel: 'Home' | 'Draw' | 'Away') {
	switch (sel) {
		case 'Home': return 'bg-emerald-500 text-emerald-950';
		case 'Draw': return 'bg-amber-400 text-amber-950';
		case 'Away': return 'bg-sky-500 text-sky-950';
	}
}

export default function App() {
	const [leagues, setLeagues] = useState<League[]>([]);
	const [selectedLeague, setSelectedLeague] = useState<string>('ALL');
	const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
	const [loading, setLoading] = useState(false);
	const [matches, setMatches] = useState<MatchPrediction[]>([]);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		fetch(`${API_BASE}/api/leagues`)
			.then(r => r.json())
			.then(d => setLeagues(d.leagues ?? []))
			.catch(() => setLeagues([]));
	}, []);

	const query = useMemo(() => {
		const p = new URLSearchParams();
		if (selectedLeague && selectedLeague !== 'ALL') p.set('league', selectedLeague);
		if (date) p.set('date', date);
		return p.toString();
	}, [selectedLeague, date]);

	useEffect(() => {
		setLoading(true);
		setError(null);
		fetch(`${API_BASE}/api/predictions?${query}`)
			.then(r => r.json())
			.then(d => setMatches(d.matches ?? []))
			.catch(() => setError('Failed to load predictions'))
			.finally(() => setLoading(false));
	}, [query]);

	return (
		<div className="min-h-full max-w-md mx-auto p-4 pb-24">
			<header className="sticky top-0 z-10 -mx-4 mb-4 bg-[#0b1220]/80 backdrop-blur border-b border-white/10 px-4 py-3">
				<h1 className="text-xl font-semibold">Soccer Predictor</h1>
				<p className="text-sm text-white/60">Major leagues + South Africa (PSL)</p>
			</header>

			<section className="grid grid-cols-2 gap-3 mb-4">
				<select
					value={selectedLeague}
					onChange={e => setSelectedLeague(e.target.value)}
					className="w-full rounded-lg bg-white/5 border border-white/10 p-3"
				>
					<option value="ALL">All leagues</option>
					{leagues.map(l => (
						<option key={l.code} value={l.code}>{l.name}</option>
					))}
				</select>
				<input
					type="date"
					value={date}
					onChange={e => setDate(e.target.value)}
					className="w-full rounded-lg bg-white/5 border border-white/10 p-3"
				/>
			</section>

			{loading && <div className="text-center py-10 text-white/60">Loading predictions…</div>}
			{error && <div className="text-center py-10 text-red-400">{error}</div>}

			<ul className="space-y-3">
				{matches.map(m => (
					<li key={m.id} className="rounded-xl bg-white/5 border border-white/10 p-3">
						<div className="flex items-center justify-between mb-2">
							<div className="text-white/90 text-sm">
								<div className="font-medium">{m.homeTeam} vs {m.awayTeam}</div>
								<div className="text-white/60 text-xs">{new Date(m.kickoff).toLocaleString()}</div>
							</div>
							<div className={`text-xs font-semibold px-2 py-1 rounded ${classForTip(m.tip.selection)}`}>{m.tip.selection} {formatPct(m.tip.confidence)}</div>
						</div>
						<div className="grid grid-cols-3 gap-2 text-center text-xs">
							<div className="rounded bg-emerald-500/10 py-1">H {formatPct(m.probabilities.home)}</div>
							<div className="rounded bg-amber-400/10 py-1">D {formatPct(m.probabilities.draw)}</div>
							<div className="rounded bg-sky-500/10 py-1">A {formatPct(m.probabilities.away)}</div>
						</div>
						<div className="mt-2 text-[10px] text-white/50">Market: {m.tip.market} • League: {m.league}</div>
					</li>
				))}
			</ul>

			{!loading && matches.length === 0 && (
				<div className="text-center py-10 text-white/60">No matches for selected filters.</div>
			)}

			<footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto -mb-0.5 p-3 bg-[#0b1220]/80 backdrop-blur border-t border-white/10">
				<div className="text-center text-[10px] text-white/50">Demo data. Do not use for betting. Add a real data API to go live.</div>
			</footer>
		</div>
	);
}
