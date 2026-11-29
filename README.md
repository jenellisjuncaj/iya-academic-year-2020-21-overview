# AY 2020–21 Enrollment Dashboard

Matches the supplied 2025–26 dashboard design. Includes fall 2020 (20203), spring 2021 (20211), and summer 2021 (20212), ACAD / IDSN / PRIN.

Open index.html directly in a browser, or deploy the contents of this folder to a static host. snapshot.js supplies local data without requiring a server. The separate IYA-AY-2020-21-dashboard.html is a self-contained copy.

To retrieve a new USC snapshot with Node.js, from this folder run:

    node scripts/refresh-data.js
    node build.cjs

Refresh failures retain the last successful data and label the failure. The Netlify build configuration performs these steps on builds; no recurring refresh schedule is configured.

Counting: use the scheduled course prefix; deduplicate each term + section number. Exclude cancelled sections, invalid counts and nonpositive capacity. Available seats = sum(max(capacity − enrollment, 0)). SCH uses exactly one valid fixed-unit value; missing or variable units are omitted, not estimated. These are currently retrievable historical records, not certified census-date counts or unduplicated student headcounts.

The course CSV export follows the program, prefix and search filters. Annual totals include all three terms.
