"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const zod_1 = require("zod");
const leagues_1 = require("./leagues");
const predictor_1 = require("./predictor");
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'predictor-server' });
});
app.get('/api/leagues', (_req, res) => {
    res.json({ leagues: (0, leagues_1.getSupportedLeagues)() });
});
const predictionsQuerySchema = zod_1.z.object({
    date: zod_1.z.string().optional(),
    league: zod_1.z.string().optional(),
});
app.get('/api/predictions', async (req, res) => {
    const parse = predictionsQuerySchema.safeParse(req.query);
    if (!parse.success) {
        return res.status(400).json({ error: 'Invalid query params' });
    }
    const { date, league } = parse.data;
    try {
        const data = await (0, predictor_1.getPredictions)({ date, league });
        res.json(data);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to generate predictions' });
    }
});
app.listen(PORT, () => {
    console.log(`Predictor API listening on http://localhost:${PORT}`);
});
