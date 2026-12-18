// What this list asks the Frontrunner Jobs API for, and how it shows it. update.mjs reads this.
// The API's vocabulary: https://jobsfrontrunner.com/api/v1
/** Roles for experienced people (`audience=likely`: the rule Frontrunner's own pages use, by the
 *  job's level, the years it asks and its pay) whose page says people in India may apply
 *  (open_to=IN), posted in the last 14 days, newest first. Both tables read the same answers. */
const SEARCH = { open_to: 'IN', audience: 'likely', since: '14', sort: 'new' };
/** Listed in India: its place says India, or its title does ("Engineering Manager (India)"). */
const inIndia = (j) => /\bIndia\b/.test(`${j.place ?? ''} ${j.title ?? ''}`);

export default {
  name: 'experienced-jobs-india',
  // utm_campaign on every link, so sign-ups from this list are counted as this list.
  campaign: 'experienced-jobs-india',
  sections: [
    { heading: 'Roles listed in India', searches: [SEARCH], keep: inIndia, maxRows: 250 },
    { heading: 'Roles listed outside India, open to people in India', searches: [SEARCH], keep: (j) => !inIndia(j), maxRows: 100 },
  ],
  maxPages: 20,
  columns: ['company', 'title', 'level', 'place', 'salary', 'posted', 'link'],
  empty: 'No open roles right now. The list updates every 6 hours.',
};
