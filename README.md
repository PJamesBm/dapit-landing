# Dapit landing page

The front door of Dapit. It is separate from the app: plain HTML, CSS and JavaScript, no install, no build.

**See it:** double-click `index.html`.

**Connect it to your app:** open `settings.js`.

1. `DAPIT_APP`: the address of your app. Until then the buttons say "Opening soon". Once it is set, a sentence typed in the search box opens your app with that search.
2. `DAPIT_APK`: the Android app. Put your `dapit.apk` in this folder and write `"dapit.apk"`. Until then the button says "Android app coming soon". `ANDROID.md`, in the folder of the app, shows how to make that file.

**Updating this page later?** Keep your own `settings.js` and `dapit.apk`, and replace everything else.

**Put it online (Vercel):**
1. Make a new GitHub repository, for example `dapit-landing`, and upload everything in this folder.
2. In Vercel choose Add New, then Project, pick that repository, leave "Framework Preset" on Other, and press Deploy.
3. For the picture that shows when somebody shares your link, open `index.html`, find `og:image`, and write the full address in front, like `https://your-page.vercel.app/art/share.png`.

| File | What it is |
|---|---|
| `index.html` | All the words. Change them here. |
| `settings.js` | The address of your app, and the Android file |
| `style.css` | How it looks. The colors are the first lines. |
| `script.js` | 1. links, 2. the giant word, 3. you scroll, you drive, 4. small demos, 5. the posting tutorial (`guides` holds every step) |
| `understand.js` | A copy of the app's "say what you need" code, so the demo is real |
| `drive/` | 121 pictures of one trip, recorded from the app |
| `art/` | The logo, the app icon, the font (Hanken Grotesk, SIL Open Font License) and one photo |

**The beta note** shows once on every device. To see it again, open the page in a private window. When Dapit is ready, delete the `<dialog>` at the end of `index.html`, and the lines under "The beta note" in `script.js`, except `start();`.

**Nothing moves?** The page follows your computer. If animation effects are off in Windows, press "Turn animations on" at the very bottom. People who get dizzy can press "Less movement" there.

**The photo** of the Temple of Leah is by Martin Michlmayr, CC BY-SA 4.0, made smaller. Keep the credit line if you keep the photo.

## How the movement works

There are only two kinds, and both are a few lines in `script.js`:

- **`scrub`** follows your scrolling, back and forth. It turns "how far down is this part?" into a number from 0 to 1, and uses it for a size, a place or an angle.
- **`arrive`** happens once, when a part comes on the screen. The browser tells us when, with an `IntersectionObserver`.

**You scroll, you drive.** This is a flip book. The app's driving view was recorded as pictures, one for every 4.5 meters, and your scrolling chooses which one is on the screen. At picture 50 day turns into sunset, at 80 into night, and for five pictures both are drawn on top of each other. The pictures load only when you come close, first a few from everywhere, then the ones in between. A phone loads half of them.

**The word.** It is a drawing (SVG) in `index.html`. The letters are the roads. `class="way"` is one long line through all of them, and `drive` uncovers it bit by bit while the jeepney follows it. When you scroll, the full stop grows until it fills the screen (`grow`).

**It plays by itself, until you touch it.** The word types new searches, a hand moves the friends in Tagbo, and the tutorial turns its own pages. The moment you press something, it stops, because then it is yours. Look for `mine`, `rest` and `hold`.

**Try it:**
1. In `script.js`, find `talk` and change what Dapi says on the road. The number in front is the picture where it starts.
2. Find `height: 620vh` in `style.css`. That is how much you have to scroll for the whole trip. Make it `300vh` for a fast driver.
3. Find `pals` and add a fourth friend: `{ name: "Tala", x: 400, y: 400 }`.
4. Find `rain` and put your own words on the signs that fall at the end.
