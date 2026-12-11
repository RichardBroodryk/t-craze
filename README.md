# T-CRAZE — Travel Cycle Running Adventure Zone

*Every Race Journey starts here...*

A free travel guide for people who travel to take part in races (marathons,
ultras, cycling, MTB, triathlon, open-water swims). Sister site of T-RAZ and T-CAZ.

Next.js static export (`output: "export"`), deployed on Vercel from `main`.

- Race data: `src/data/racesMajors.ts`, `racesMarathons.ts`, `racesMore.ts` (one object per race)
- Hubs, regions, date helpers: `src/data/races.ts`
- Affiliate links: `src/lib/booking.ts`
- Site name / URL: `src/lib/site.ts`

Update each race once a year: date, entry details, any course or venue change.
