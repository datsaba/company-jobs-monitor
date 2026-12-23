#!/usr/bin/env sh
# Runs the monitor and prints the jobs as JSON.
# Set your token first:  export APIFY_TOKEN=your_token
# This call waits for the run to finish, so use it for small lists of companies.

curl -s -X POST \
  "https://api.apify.com/v2/acts/datsaba~company-jobs-monitor/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d @sales-hiring-signals.json
