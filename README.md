# XP Aerospace Holiday Party: seating chart

A one-page seating chart for the Crystal One Ballroom: 40 seats in a U-shape, with chairs on both sides of each table.
Names save to the site through Netlify Blobs, so everyone who opens the link sees the same chart.

## What's inside
- `index.html`: the seating chart page
- `netlify/functions/seating.mjs`: saves and loads the seats at `/api/seating`
- `netlify/functions/checkin.mjs`: saves and loads arrivals at `/api/checkin` using Netlify Database
- `netlify.toml`, `package.json`: Netlify settings and dependencies

## Deploy (choose one)
Drag-and-drop deploys don't run functions, so saving would not work that way. Use one of these instead:

1. **GitHub (recommended):** put this folder in a GitHub repo. In Netlify, choose Add new site → Import an existing project, pick the repo, and keep the defaults.
2. **Netlify CLI:** in this folder run `npm install`, then `npx netlify-cli deploy --prod`.
3. **Netlify's agent:** if you built the RSVP site with Netlify's AI agent, you can upload this folder there and ask it to deploy it as a new site.

## Optional: require a PIN to save
In Netlify go to Site configuration → Environment variables and add `EDIT_PIN` with any value, then redeploy.
Anyone can still view and print the chart, but only people with the PIN can save changes.
The same PIN protects check-in and undo actions. The arrival list is readable without the PIN.

## Using it
- The head table has four seats per side. Seats 16 and 40 moved from the bottom of the outer rows to the inside of the head table. Seats 1 and 6 lead the outer rows, and existing 40-seat charts keep their assignments by seat number.
- When opening a saved 42- or 50-seat chart, review the migration notice, reassign any guests listed to open seats, and click **Save changes** to keep the 40-seat layout.
- To seat someone, click their name in the guest list, then click a seat. You can also click any seat and type a name.
- Click **Save changes** to save. The page refreshes every 30 seconds to pick up other people's edits.
- **Print / Save PDF** prints page 1, the floor plan, and page 2, the seat list with RSVP status and dietary notes.
- **Download for Excel** downloads a CSV of seat, location, name, RSVP status and dietary notes.
- Seats colored red are being held for guests who haven't RSVP'd yet (each with a +1). Seats colored orange are guests with a dietary restriction.

## Updating the guest list
Use **Guest list & RSVPs** to add or edit parties, update RSVP status, and record dietary notes. Click **Save changes** to share those updates with everyone who opens the chart. These edits don't require a redeploy.

## Checking in guests
Open **Check-in** to look up a guest or party, see their seat and dietary notes, record arrivals or walk-ins, and undo mistakes. Greeters on separate devices share the same arrival list. **Print check-in list** gives you a paper backup.
