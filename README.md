# Stride: your fitness app for iPhone

Stride tracks runs, walks, rides and hikes with GPS, and logs your food, water, steps and workouts. It also suggests workouts and meals, and has a budget grocery guide with prices and shops in Mysuru (checked 5 Dec 2026).

It's a web app you add to your home screen. It needs to be hosted on an **https** link so the iPhone allows GPS.

## Put it online (pick one)

### Option A: Netlify Drop (easiest, about 2 minutes, free)
1. On your laptop, unzip `stride.zip`. You get a folder called `stride`.
2. Go to https://app.netlify.com/drop and sign up free, with GitHub or email.
3. Drag the whole `stride` folder onto the page.
4. You get a link like `https://something.netlify.app`. That's your app.

### Option B: GitHub Pages (free, uses your Abuuapp repo)
1. On github.com, open your repo and choose **Add file → Upload files**.
2. Switch to the **`gh-pages`** branch first (that is the branch Stride is served from), then choose **Add file → Upload files** and drag in the *contents* of the `stride` folder (index.html, sw.js, manifest.webmanifest, the icons, and the `ex`, `leaflet` and `lib` folders), then commit.
3. Go to **Settings → Pages**, set Source to *Deploy from a branch* and pick `gh-pages` / `(root)`, then save.
4. After a minute your app is at `https://abuuapp.github.io/Abuuapp/`.

## Install on your iPhone
1. Open your link in **Safari**.
2. Tap **Share**, then **Add to Home Screen**, then **Add**.
3. Open Stride from the new icon. Set up your profile, and allow Location when you first tap Record.

## Good to know
- **Keep Stride open while recording.** iPhone web apps can't use GPS with the screen off. Stride keeps the screen awake while you record, and calls out each kilometre.
- **Steps:** copy them from the Health app. Web apps can't read Apple Health.
- **Your data stays on your phone.** Use Profile → Save backup now and then.
- **Maps need internet.** The rest of the app works offline once it has opened.
- **Prices** are approximate. Tap any price in the Budget tab to change it to what you pay.

## What's new in v25
- Fixed home hero stat tiles overlapping/clipping on iPhone: stats now stack as full-width rows beside the rings with shrink-safe values, so Food/Protein/Water/Steps always fit.

## What's new in v24

- Fresh home screen: dark premium hero card with greeting, glowing progress rings, stat tiles and one-tap quick actions.
- Water is now in litres everywhere (e.g. 1.25 L of 2.5 L), with +250 ml / +500 ml quick-add buttons. Your old glass counts convert automatically (1 glass = 250 ml), once only — history is kept.

## What's new in v23

- Food snap logging: "How much did you eat?" portion picker (½/1/1½/2 plates) scales the calculated calories and protein before adding to today, with the totals on the button.

## What's new in v22

- Beef dishes added: halal beef biryani, beef curry, Kerala beef fry, beef shawarma, beef burger.

## What's new in v21

- Halal food library expanded by 140+ foods: honey and condiments, halal chicken/mutton/beef/kebab/shawarma, seafood, eggs, paneer and dairy, fruits, nuts and seeds, Indian street food and regional dishes, Arabic dishes (mandi, kabsa, hummus, falafel, kunafa, baklava), sweets, snacks, drinks and high-protein staples. No pork or alcohol items.

## What's new in v20

- More foods/supplements in search: protein bar, ready-to-drink protein shake, mass gainer, multivitamin, omega-3, vitamin D3, electrolytes/ORS, Greek yogurt, dates — plus search synonyms (protein powder, supplement, vitamin, bar…).

## What's new in v19

- Updates now apply themselves: Stride checks for a new version every time it is opened/foregrounded and reloads once when one lands, so new features (like creatine) appear without manual cache clearing. Version label shown in Workouts.

## What's new in v18

- Creatine added: searchable in the food log (5 g, 0 kcal), in market prices (plain monohydrate, ~₹9/day), and a daily "tap when you take creatine" button with streak in Today's food.

## What's new in v17

- Budget & shops tab rebuilt: weekly-budget chips with per-day cost, plan grouped by shop with tick-off progress, top-8 cheapest-protein ranking in your city/currency, city-aware shop addresses with map links and online stores, prices tucked away.
- Outside means anywhere: new Spot scan in Workouts — photograph your spot (park, field, terrace, beach, stairs, street), on-device analysis detects bar/bench/stairs/wall/open space/sand/hill/weights, tap chips to correct, and Stride builds a guided workout for that exact spot.
- Fixed a v16 clash where the meal-budget card shared a function/field name with the weekly budget.

## What's new in v16

- "Meals on my budget" card in Food: pick a per-meal budget, get the best protein-for-your-money dishes (diet-aware, aware of protein still needed today) with cost/kcal/protein per serving, one tap to the full recipe (ingredients, shop addresses, buy links, cooking steps) or to log it.

## What's new in v15

- Food log simplified: plain-language daily summary (kcal eaten/left and protein to go with progress bars), search-first adding with big tap targets, one-tap common foods for the time of day, today's list grouped with − / + quantity buttons, no portion selector maths, and Body/7-day stats collapsed out of the way.

## What's new in v14

- Food snap is worldwide: auto-detect reads your city and country anywhere, switches shop names/addresses/map links to that city, online buy links to local stores (Blinkit/BigBasket in India, Walmart/Instacart in the US, Tesco in the UK, Carrefour in the Gulf, FairPrice in Singapore, Woolworths in Australia, and more), and ingredient costs to local currency.

## What's new in v13

- Food snap auto-detect now works for any city in India: GPS + reverse geocoding reads your actual city and switches shop names, addresses and map links to it (presets with famous markets for Chennai, Hyderabad, Mumbai, Delhi, Pune, Kolkata, Ahmedabad, Kochi, Mangaluru, Hubballi; any other city gets nearest-shop map links for that city). Online buy links work India-wide.

## What's new in v12

- Food snap shopping city: Mysuru / Bengaluru / Auto-detect (GPS picks the nearer city). Shop names, addresses and map links switch with the city — Devaraja Market in Mysuru, KR Market / Russell Market in Bengaluru. Online buy links work in both.

## What's new in v11

- Food snap ingredients now carry real Mysuru shop addresses (Devaraja Market, Smart Bazaar BM Habitat Mall, nearest Nandini booth / meat shop / kirana via Map links) and direct online buy links per ingredient (Blinkit, BigBasket, Zepto search).

## What's new in v10

- **Food snap** (Food tab): upload a photo or video of a dish — or a cooking video — and Stride identifies it on your phone (MobileCLIP, ~55 MB one-time download on Wi-Fi, then offline; the file never leaves the phone). You get top guesses to confirm, then the full recipe: ingredients with where to buy them in Mysuru and approx. cost, servings scaler (1/2/4), step-by-step cooking, a cooking-video link, a copyable shopping list, and one-tap logging of a serving. 30 dishes built in, mostly Indian; you can also pick a dish manually without uploading anything.

## What's new in v9

- **Where are you training?** Pick Home, Outside or Gym at the top of Workouts — Stride remembers it and puts the right programs first, each labelled with where it works.
- **New Outside / park program**: bench, steps and a pull-up bar — walking lunges, step-ups, incline push-ups, box jumps, skipping and single-leg bridges.
- **Proper exercise demos**: every demo now loops labelled START → FINISH (tap to pause), holds show a single HOLD THIS POSITION frame, list thumbnails are one clear photo, and wrong photos were replaced (scissor kicks, dumbbell press, glute stretch). Each exercise page shows what it works, tempo, and a no-equipment swap.
- **Smarter workouts**: gentler week-to-week progression with caps, longer rests on big lifts and shorter on core/isolation, and a few program fixes (balanced full-body day, no double deadlift week).

## What's new in v8
- **Your next move** on Home: one clear action for right now (first meal, protein gap with the cheapest fix, today's training, water, or steps), plus a day streak and a Monday–Sunday consistency row.
- **Quick-add frequent foods** learned from your own log, **½ / 1 / 2 portion** sizes when adding food, and **Undo** when you remove food or tap +Water / +1k steps by mistake.
- **Last 7 days** insights: average calories, protein, sleep and water, with a weight trend line.
- **Shopping list that sticks around**: the weekly plan is saved on the phone, you can tick items off while shopping (even offline), and copy/share the list.
- **Backup reminder** in Profile if you have never backed up or your last backup is over two weeks old.
- Faster, safer offline cache: the app shell installs first and exercise photos cache as you view them, so updates can't be blocked by one slow image. Home-screen shortcuts for Record, Food and Workouts where the phone supports them.
- Your existing data is untouched — v8 reads the same on-phone storage and old backups still restore.
- **Photo check** (Workouts tab): upload a full-body front photo, plus an optional side photo, and Stride analyses alignment and proportions **on the phone** (MediaPipe pose landmarks; the photo is never uploaded and is only saved if you tick the box). It ranks your top 3 focus areas with what to do each week, combining the measurements with the areas you mark as lagging. Landmarks can't measure body fat or muscle size, so retake in the same pose and light every 4 weeks to compare.
