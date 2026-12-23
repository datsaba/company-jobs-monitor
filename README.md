# Company Jobs Monitor: guide and examples

Examples and recipes for [Company Jobs Monitor](https://apify.com/datsaba/company-jobs-monitor), a tool on Apify that watches the career boards of the companies you choose and returns only the jobs posted since the last run.

This repository is maintained by the tool's developer. It holds documentation and examples, not the tool's source code.

## What it does

You give it a list of companies. It reads their public job boards and returns each open job in one consistent format: title, department, locations, workplace type, employment type, salary where published, dates and links. With **Only new jobs** switched on and a schedule, each run gives you just what's new.

It reads public job boards hosted on eight platforms:

| Platform | Job board URL looks like |
|---|---|
| Greenhouse | `boards.greenhouse.io/company` or `job-boards.greenhouse.io/company` |
| Lever | `jobs.lever.co/company` |
| Ashby | `jobs.ashbyhq.com/company` |
| Workable | `apply.workable.com/company` |
| SmartRecruiters | `jobs.smartrecruiters.com/Company` |
| Personio | `company.jobs.personio.de` or `company.jobs.personio.com` |
| Teamtailor | `company.teamtailor.com` |
| Pinpoint | `company.pinpointhq.com` |

## Quick start

1. Open [the tool on Apify](https://apify.com/datsaba/company-jobs-monitor) and press **Try for free**.
2. Paste the job board URLs of the companies you want to follow.
3. Switch on **Only new jobs**, give the monitor a name, and run it.
4. Add a schedule so it runs every day.

The first run returns every matching open job. Later runs return only new ones.

## Ready-made inputs

Copy one of these into the tool's JSON input and change the companies.

| File | Use it for |
|---|---|
| [examples/sales-hiring-signals.json](examples/sales-hiring-signals.json) | Sales teams: spot target accounts that start hiring for the roles you sell to |
| [examples/recruiter-target-accounts.json](examples/recruiter-target-accounts.json) | Recruiters and agencies: follow client and prospect companies |
| [examples/job-seeker-watchlist.json](examples/job-seeker-watchlist.json) | Job seekers: a short daily list from employers you care about |
| [examples/one-off-export.json](examples/one-off-export.json) | A full export of every open job, with descriptions |

## Run it from code

You need an Apify API token, which you find in Apify Console under Settings, API & Integrations. Keep it out of your code and out of version control.

- [examples/run-with-curl.sh](examples/run-with-curl.sh): one HTTP request that runs the monitor and returns the jobs.
- [examples/run-with-node.mjs](examples/run-with-node.mjs): the same with the official `apify-client` package.

## Send new jobs somewhere

The monitor only produces the list. To deliver it:

- **Slack, email, Google Sheets and similar:** in Apify Console, open the tool's Integrations tab and connect the app. Each finished run sends its results there.
- **Your own system:** add a webhook for the "run succeeded" event. Your endpoint receives the run details, including the dataset ID, and can fetch the new jobs from the Apify API.
- **Make, n8n, Zapier:** use the Apify app or node in those tools, choose "run an Actor", and select `datsaba/company-jobs-monitor`.

## Good to know

- **Use job board URLs, not bare names.** A name like `acme` is looked up on every platform, and different companies often share a name.
- **Fields differ by platform.** Salary is published only on Lever, Ashby and Pinpoint boards. Missing fields are `null`; nothing is guessed.
- **One monitor name per search.** The monitor remembers what it has already delivered under that name.
- **Cost control.** You pay per company checked and per job returned, and you can cap the cost of each run. Current prices are on the tool's page.

## Questions and problems

Open an issue on the tool's [Issues tab on Apify](https://apify.com/datsaba/company-jobs-monitor/issues) and include the run ID.

## Independence

This is an independent tool. It is not affiliated with, sponsored by or endorsed by Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Personio, Teamtailor, Pinpoint or any company whose jobs it reads. It reads only job postings that companies have published for the public.

The examples in this repository are released under the MIT License.
