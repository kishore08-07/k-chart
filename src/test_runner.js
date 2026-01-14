import { fetchStats } from './fetcher.js';
import { renderSVG } from './renderer.js';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const username = process.argv[2] || 'torvalds';

console.log(`Fetching stats for ${username}...`);

try {
    const stats = await fetchStats(username);
    const theme = process.argv[3] || 'light';
    console.log('Stats fetched:', stats);

    const svg = renderSVG(stats, { theme });
    fs.writeFileSync('output.svg', svg);
    console.log('SVG generated at output.svg');
} catch (error) {
    console.error('Error:', error.message);
}
