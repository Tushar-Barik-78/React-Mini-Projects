<div align="center">

# ⚛️ React Mini Projects

### *A curated collection of hands-on React projects — built to learn, experiment, and grow.*

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

---

## 🗂️ Projects at a Glance

| # | Project | Key Concepts | API Used |
|---|---------|-------------|----------|
| 💱 | **Currency Converter** | `useState`, `axios`, async/await | ExchangeRate API |
| 🐾 | **Pokémon Explorer** | `useEffect`, `Promise.all`, search/filter | PokéAPI |
| 🧠 | **Quiz App** | Component architecture, Timer, Progress | Local questions |
| 📋 | **React Accordion** | Conditional rendering, state lifting | Local JSON |
| 🧭 | **Responsive Navbar** | `useRef`, outside-click detection, mobile menu | — |

---

## 📁 Project Structure

```
React-Mini-Projects/
│
├── 💱 Currency_Converter_1/
├── 🐾 Pokemon_react/
├── 🧠 Quiz App/
├── 📋 React_Accordian/
└── 🧭 React_Navbar/
```

Each project is a **standalone Vite + React app** — just install and run!

---

## 🔍 Project Breakdown

---

### 💱 Currency Converter

> Convert currencies in real-time with live exchange rates.

**Features:**
- Convert between **INR, USD, EUR, GBP, AUD, OMR**
- Real-time rates via **ExchangeRate API**
- Smart loading state — button disabled during fetch
- Clean result display: `Amount FROM = Result TO`

**Tech Highlights:**
```jsx
// Axios instance with env-based base URL
const api = axios.create({ baseURL: process.env.API_KEY });

// Async conversion handler
const res = await currencyConverter(fromCur, toCur, amount);
setResult(res.data.conversion_result);
```

> ⚙️ **Setup:** Add your ExchangeRate API key in `.env` as `VITE_API_KEY=your_key`

---

### 🐾 Pokémon Explorer

> Browse and search your favourite Pokémon with rich stats and artwork.

**Features:**
- Fetches **20 Pokémon** from [PokéAPI](https://pokeapi.co/)
- Live **search bar** to filter by name
- Displays: name, type, height, weight, speed, attack, experience & abilities
- Beautiful dream-world artwork per card
- Full **loading & error state** handling

**Tech Highlights:**
```jsx
// Parallel fetch using Promise.all
const detailed_Promise = pokemonArr.map(async (p) => {
  const res = await fetch(p.url);
  return res.json();
});
const detailed_data = await Promise.all(detailed_Promise);

// Real-time search filter
const SearchedArr = pokemonArr.filter((card) =>
  card.name.toLowerCase().includes(search.toLowerCase())
);
```

---

### 🧠 Quiz App

> A timed multiple-choice quiz to test your React & JavaScript knowledge.

**Features:**
- **8 curated questions** on React, JS & Web Dev
- **5-minute countdown timer** with live display
- Progress bar showing current question & completion %
- Answer explanation shown after each selection
- Previous / Next navigation between questions
- Final **score & performance result screen**
- Clean Tailwind UI with smooth transitions

**Component Architecture:**
```
Quiz App/
└── src/
    └── components/
        ├── QuizStart.jsx    → Landing screen with rules
        ├── Questions.jsx    → Question + options + explanation
        ├── ProgressBar.jsx  → Progress tracker
        ├── Timer.jsx        → Countdown timer
        └── Results.jsx      → Score + performance summary
```

---

### 📋 React Accordion (FAQ)

> An elegant FAQ section with show-one-at-a-time accordion behaviour.

**Features:**
- FAQ data loaded from a **local JSON file**
- Click to expand an answer — clicking another **auto-closes the previous**
- Implemented via **state lifting** — `active` state managed in parent
- Toggle button text changes between `Show` ↔ `Close`

**Tech Highlights:**
```jsx
// Show only one accordion open at a time
const onToggle = (id) => {
  setActive(active === id ? false : id);
};

// FAQ topics covered in JSON:
// ✅ var vs let vs const  ✅ Closures  ✅ == vs ===  ✅ Promises
```

---

### 🧭 Responsive Navbar

> A production-ready navbar with mobile hamburger menu and smart outside-click detection.

**Features:**
- Fully **responsive** — desktop nav + mobile hamburger menu
- Click **outside the menu** to auto-close (via `useRef`)
- Smooth toggle between web and mobile view classes
- Hero section with a two-column layout (text + image)
- Footer with dynamic contact info rendered from JSON
  - 📍 Location | 📞 Phone | ✉️ Email
- Contact link connected to Instagram profile

**Tech Highlights:**
```jsx
// Outside-click detection using useRef
useEffect(() => {
  const handleClickOutside = (event) => {
    if (
      menuRef.current && !menuRef.current.contains(event.target) &&
      buttonRef.current && !buttonRef.current.contains(event.target)
    ) {
      setShowMenu(false);
    }
  };
  document.addEventListener("mousedown", handleClickOutside);
  return () => document.removeEventListener("mousedown", handleClickOutside);
}, []);
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+`
- npm or yarn

### Run Any Project

```bash
# 1. Clone the repo
git clone https://github.com/Tushar-Barik-78/React-Mini-Projects.git

# 2. Go into a project folder
cd React-Mini-Projects/Pokemon_react

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

> Open `http://localhost:5173` in your browser 🎉

---

## ⚙️ API Keys Setup

| Project | API | Where to add |
|---------|-----|-------------|
| Currency Converter | [ExchangeRate-API](https://www.exchangerate-api.com/) | `.env` → `VITE_API_KEY=your_key` |
| Pokémon Explorer | [PokéAPI](https://pokeapi.co/) — Free, no key needed | — |

---

## 🧰 Tech Stack

| Tool | Purpose |
|------|---------|
| ⚛️ React 18 | UI Library |
| ⚡ Vite | Build Tool & Dev Server |
| 🎨 Tailwind CSS | Utility-first Styling (Quiz App) |
| 📦 Axios | HTTP Client (Currency Converter) |
| 🔣 React Icons | Icon Library (Navbar) |
| 🎯 Lucide React | Icon Library (Quiz App) |

---

## 💡 Concepts Covered

```
✅ useState & useEffect hooks       ✅ Component composition & props
✅ Async/Await & Promise.all        ✅ Real API integration
✅ useRef for DOM access            ✅ State lifting & sharing
✅ Conditional rendering            ✅ List rendering with .map()
✅ Search & filter functionality    ✅ Responsive design patterns
✅ Environment variables (Vite)     ✅ Dynamic data from JSON files
```

---

## 🤝 Contributing

Got an idea for a new React mini project? Contributions are welcome!

1. Fork the repo
2. Create a new branch: `git checkout -b feature/my-new-project`
3. Commit your changes: `git commit -m "Add: My New Project"`
4. Push and open a Pull Request

> ⭐ Star the repo if you found it useful — it helps a lot!

---

## 👨‍💻 Author

**Tushar Barik**
- 🐙 GitHub: [@Tushar-Barik-78](https://github.com/Tushar-Barik-78)
- 📸 Instagram: [@tushar_barik_06](https://www.instagram.com/tushar_barik_06/)

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).

---

<div align="center">

*Made with ❤️ and lots of ☕ — Keep building, keep growing!*

</div>
