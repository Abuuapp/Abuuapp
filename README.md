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
2. Drag in the *contents* of the `stride` folder (index.html, sw.js, manifest.webmanifest, the icons and the `leaflet` folder), then commit.
3. Go to **Settings → Pages**, set Source to *Deploy from a branch* and pick `main` / `(root)`, then save.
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
