# Portfolio redesign brief

Inspired by portfolio.rishit.site: the same *kind* of playful retro-OS feel, but not a copy.
Use our own name, our own mascot, our own jokes and our own layout. Never copy its text, images or code.

## Concept
The site is a tiny fake operating system: **"abhyuday_os"** (name can change).
Visitors "boot" it, then explore through windows, a dock and a working terminal.
Tone: lowercase, self-aware, a little cheeky. Short jokes in captions and empty states.

## Color theme (warm dark, retro CRT)
| token        | value     | use                                 |
|--------------|-----------|-------------------------------------|
| --bg         | #0b0b0c   | page background                     |
| --panel      | #1b1810   | windows, cards                      |
| --panel-2    | #3a352b   | borders, title bars                 |
| --ink        | #f2ecdf   | main text (warm off-white)          |
| --ink-dim    | #a39b86   | secondary text                      |
| --amber      | #ffb000   | primary accent, highlights          |
| --blue       | #1d3f9c   | secondary accent                    |
| --red        | #d1301f   | alerts, close buttons               |
| --green      | #39d353   | success, stats, terminal prompt     |
| --paper      | #f6f1e4   | sticky notes / paper elements       |
| --sticky     | #ffe066   | sticky-note yellow                  |

Pick our own twist on top, e.g. a different signature accent, so it doesn't read as a clone.

## Typography
- Body / UI: **JetBrains Mono** (monospace everywhere)
- Handwritten notes and annotations: **Caveat**
- Rare loud stickers: **Permanent Marker**
- Big hero headline: heavy mono, 2 colors (ink + amber), tight line-height

## Signature elements (our versions)
1. **Boot screen**: fake BIOS text types out, "press any key to skip".
2. **Menu bar** on top: os name, current app, fun toggles (sfx, music), live local clock.
3. **Hero**: big chunky headline, one-line bio, stat counters (count up on load).
4. **Mascot**: our own draggable character (not a robot TV head), idle bob + blink animation, speech bubbles.
5. **Working terminal** window: `help`, `about`, `projects`, `resume`, `contact`, plus a few easter-egg commands.
6. **Sticky note** todo list with handwritten font, slightly rotated.
7. **Desktop icons** on the left (resume.pdf, etc.).
8. **Dock** at the bottom: each section (about, experience, projects, skills, certificates, contact) opens as an app window.
9. **Secrets counter** (x/N easter eggs found) + toast popups when one is unlocked.
10. Small sound effects with an off switch, respects `prefers-reduced-motion`.

## Animations
- Blinking cursor, typewriter text
- Toasts slide in / out
- Mascot: bob, hop, blink, talk, pop
- Windows: open with a quick scale+fade, draggable
- Hover: slight lift and tilt on icons and cards
- Keep everything snappy (150–300 ms) and disable heavy motion for reduced-motion users

## Section mapping (existing components → OS apps)
| current component | becomes                                    |
|-------------------|--------------------------------------------|
| Background        | desktop wallpaper (subtle grain / scanlines) |
| Navbar            | top menu bar                               |
| Hero              | desktop home: headline, stats, mascot      |
| About             | `about.txt` / notebook window              |
| Experience        | `career.log` window (timeline)             |
| Projects          | `projects/` folder window with cards       |
| Skills            | `skills` app (badges / inventory)          |
| Certificates      | `trophies/` folder                         |
| Contact           | `mail.app` window                          |
| Footer            | dock + status line                         |

## Build order
1. Design tokens + fonts (globals.css)
2. Boot screen + menu bar + hero (landing page)
3. Terminal window
4. Dock + window system
5. Each section as an app, one at a time
6. Easter eggs, sounds, mobile layout, performance pass
