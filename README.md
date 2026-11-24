# SmartFlight React frontend

This is the first frontend lesson: the homepage from our agreed SmartFlight design, recreated in simple React and plain CSS.

## What is ready

- Matching blue-and-white header, hero illustration, search form, destination cards, flight cards, and footer.
- Working sample search by origin, destination, date, and passenger count.
- Destination buttons that display matching flights.
- A selected-flight information panel and an empty-results message.
- Responsive layouts for desktop, tablet, and mobile.

Account pages, a separate search-results page, the full flight-details page, booking pages, management pages, backend calls, and AI will be added later. Header account buttons are intentionally disabled. This stage uses sample data only. Refreshing resets all selections.

## Run on your computer

Install Node.js with npm if it is not already installed. This project needs Node.js 20.19+ or 22.12+ (or a newer compatible release).

Open this folder in VS Code. In its terminal, run:

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. Vite updates the browser when you save your changes. Stop the server with Ctrl+C.

To make the deployment version:

```sh
npm run build
npm run preview
```

Do not open index.html directly by double-clicking it. React source files need the development server or built version served over HTTP.

## Read the files in this order

1. `src/main.jsx`: starts React and loads the stylesheet.
2. `src/App.jsx`: puts the header, homepage, and footer together.
3. `src/pages/Home.jsx`: displays the sections and remembers search/selected-flight values.
4. `src/components/SearchForm.jsx`: handles inputs with useState and submits them to Home.
5. `src/components/FlightCard.jsx`: displays a flight received through props.
6. `src/data/flights.js`: the ordinary JavaScript arrays used as sample data.
7. `src/styles.css`: all styling, with numbered sections and responsive rules.

## Folder map

```text
src/
  main.jsx
  App.jsx
  styles.css
  pages/
    Home.jsx
  components/
    Header.jsx
    Footer.jsx
    Hero.jsx
    SearchForm.jsx
    FlightCard.jsx
    DestinationCard.jsx
  data/
    flights.js
public/
  images/
    logo.svg
    hero.svg
    istanbul.svg
    cairo.svg
    dubai.svg
```

## The React ideas used here

**Component:** a function returning JSX, the HTML-like markup React displays. Component names start with a capital letter. In JSX, use `className` instead of HTML's `class`.

**Props:** values passed from a parent component to a child. `FlightCard` receives a flight and a function to call when its button is clicked.

**State:** values React remembers between renders. `useState` returns a value and a setter. Calling the setter asks React to update the screen. Example: `const [to, setTo] = useState('IST')`.

**Events:** functions run when someone clicks a button, changes a field, or submits a form. `event.preventDefault()` prevents a form from reloading the page.

**Lists:** `.map()` turns an array into repeated JSX. Each repeated component has a stable `key`, such as a flight ID.

**Conditions:** `&&` displays a section only when a condition is true. `condition ? A : B` chooses one of two alternatives.

There is no TypeScript, UI library, routing package, global state library, custom hook, CSS framework, or backend integration in this stage.

## Try these examples

- Amman → Istanbul, 15 January 2027: 2 results.
- Amman → Cairo, 18 January 2027: 1 result.
- Amman → Dubai, 22 January 2027: no available flights because the sample flight is sold out.
- Choose the same departure/arrival airport: inline validation error.
- Click View flight: the selected-flight panel appears below Popular flights.
- Click a destination's Explore flights: results appear below the search form. The form keeps its own input values; the results heading shows the destination search you selected.

## Easy exercises for the team

1. Change the welcome text in `Hero.jsx`.
2. Change one sample price in `flights.js` and see the card update.
3. Change `--primary` in `styles.css` and see the shared color update.
4. Read how SearchForm calls `onSearch` and Home receives it.
5. Add another sample flight using the same fields and a unique ID.

Use sample dates shown on the page. These are fixed demonstration flights, not live schedules.

## Share with teammates

Share the project ZIP or commit this folder to your team's repository. Each teammate runs `npm install` and `npm run dev` in their own copy. Do not share `node_modules`; npm recreates it from package.json and package-lock.json. Use the same lockfile so everyone installs the same versions.
