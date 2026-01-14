import { fetchStats } from '../src/fetcher.js';
import { renderSVG } from '../src/renderer.js';

export default async function handler(req, res) {
    const { username } = req.query;

    if (!username) {
        return res.status(400).send('Please provide a ?username= query parameter');
    }

    try {
        const stats = await fetchStats(username);
        const svg = renderSVG(stats, req.query);

        res.setHeader('Content-Type', 'image/svg+xml');
        res.setHeader('Cache-Control', 'public, max-age=1800');

        return res.send(svg);
    } catch (error) {
        console.error(error);
        return res.status(500).send('Error generating stats: ' + error.message);
    }
}
