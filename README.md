# Samiksha Patil | A Little World of Four Seasons

An illustrated, interactive developer portfolio. One hand-drawn girl guides visitors through spring, summer, monsoon and winter while they explore projects, skills and the journey so far.

> Every season tells a different story. Every project tells a part of mine.

**Live:** https://sammmiksha.github.io/samiksha-portfolio/

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

Needs Node.js 20.19 or newer.

## Edit the content

| What | Where |
|---|---|
| Name, links, about text, resume path, contact form key | `src/data/profile.js` |
| Projects in the storybook | `src/data/projects.js` |
| Project screenshots | `src/assets/projects/<project id>.webp` (16:10) |
| Skills | `src/data/skills.js` |
| Journey timeline | `src/data/experience.js` |
| Months for each season | `src/config/seasons.js` |
| Season colours | `src/styles/themes.css` |
| Resume file | `public/assets/resume.pdf` |

In `projects.js`, a field set to `null` shows a "not written yet" note, or hides the button if it is a link.

## Seasons

Automatic mode follows the visitor's own calendar: spring February to March, summer April to May, monsoon June to September, winter October to January. No location permission is requested. A season picked by hand is remembered in the browser until **Auto** is chosen again.

## Contact form

Messages are sent through [Web3Forms](https://web3forms.com). To switch it on, enter the inbox address on their site and paste the access key you receive into `contact.accessKey` in `src/data/profile.js`. The key is public by design. While it is empty, the form opens the visitor's own email app with the message filled in.

## Deploy

`.github/workflows/deploy.yml` builds and publishes on every push to `main`. In the repository settings, open **Pages** and set **Source** to **GitHub Actions** before the first push.

## Built with

React, Vite, Framer Motion, plain CSS, SVG and Canvas, Lucide and Simple Icons.
