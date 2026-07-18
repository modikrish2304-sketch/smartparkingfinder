# Smart Parking Finder

A front-end-only demo of a smart parking platform for Indian cities, built for a college TechCast presentation. No backend, no frameworks — plain HTML, CSS and JavaScript.

## Folder structure

```
SmartParkingFinder/
│── index.html      → all 10 "pages" as anchored sections in one file
│── style.css        → design tokens, layout, glassmorphism, responsive rules
│── script.js         → search, booking, dashboard, theme toggle, animations
│── images/           → (empty — all images are loaded from Unsplash by URL)
│── assets/            → (empty — reserved for any local icons/exports you add)
│── README.md
```

## How to run

No build step needed. Open `index.html` directly in a browser, or serve the folder locally, e.g.:

```
cd SmartParkingFinder
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## What's implemented

- Sticky nav with active-section highlighting, mobile hamburger menu, smooth scrolling
- Dark/light theme toggle (saved in `localStorage`)
- Animated hero counters and scroll-reveal on cards
- A live-looking "slot grid" animation in the hero (signature visual motif, echoed in the Dashboard)
- **Find Parking**: search by city/area, dynamically generated result cards, "available only" filter, sample dataset covering Ahmedabad, Mumbai, Delhi, Bengaluru, Hyderabad, Pune and Jaipur
- **Booking**: modal form with field validation (name, 10-digit mobile, vehicle number, date/time/duration), live price calculator, success popup with a generated Booking ID, timestamp and estimated cost
- **Dashboard**: total/available/occupied/reserved slot counts with animated progress bars, updates live as demo bookings are made
- Contact form with email validation and inline success message
- Scroll-to-top button and a live footer clock

## Notes for presentation

- All data (parking lots, counters, dashboard totals) is sample data defined at the top of `script.js` in `PARKING_DATA` — swap it for a real API response later without touching the UI code.
- Booking data is not persisted (no backend) — it only updates the in-memory dataset and dashboard for the current browser session.
