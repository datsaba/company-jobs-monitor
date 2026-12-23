// Runs the monitor and prints the new jobs.
// Setup:  npm install apify-client
// Run:    APIFY_TOKEN=your_token node run-with-node.mjs

import { readFile } from 'node:fs/promises';
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = JSON.parse(await readFile(new URL('./sales-hiring-signals.json', import.meta.url), 'utf8'));

// Starts the run and waits for it to finish.
const run = await client.actor('datsaba/company-jobs-monitor').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();

console.log(`${items.length} new jobs`);
for (const job of items) {
    console.log(`${job.companyName ?? job.companyBoard}: ${job.title} (${job.locations.join('; ')}) ${job.jobUrl}`);
}
