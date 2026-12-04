# UI/UX Portfolio — Jeedi Joshua Chris Vimal (`URK25CS1140`)

A multi-page personal UI/UX design and front-end web development portfolio built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero external frameworks or build tools).

## Author
- **Name:** Jeedi Joshua Chris Vimal
- **Registration No:** `URK25CS1140`
- **Program:** 2nd Year B.Tech Computer Science & Engineering, Karunya Institute of Technology and Sciences, Coimbatore

## Features
- **Dark / Light Theme Toggle:** Persistent monochrome dark (`#0D0D0D`) and clean light (`#FFFFFF`) modes powered by CSS custom properties and `localStorage`.
- **Responsive Navigation:** Sticky header with mobile drawer toggle (`aria-expanded`) and active-page highlighting.
- **Interactive Project Filtering:** Filter case studies by category (*All*, *EdTech & Academic*, *Web & Portfolio*, *Community & Internship*) with live status updates.
- **Accessible Contact & Feedback Form:** Client-side validation on `blur` and `submit` with a live structured submission preview.
- **Typography:** Uses Google Fonts (**Fraunces**, **Plus Jakarta Sans**, and **JetBrains Mono**).

## Featured Projects
| Project | Category | Links |
| :--- | :--- | :--- |
| **Assessly** | EdTech / Online Quiz & Assessment Platform | [GitHub](https://github.com/jeedijoshua/assessly) |
| **JeediWebDev (`INDEX1140`)** | Personal Web & UI Showcase | [Live Site](https://jeediwebdev.vercel.app) · [GitHub](https://github.com/jeedijoshua/INDEX1140) |
| **Zion Prayer Tower Anantapur** | Church Website UI/UX | [Live Site](https://zionprayertoweratp.vercel.app/#home) |
| **IncuXai Academy & HireFlow** | Internship UI/UX Work | [IncuXai Academy](https://incuxaicademy.incuxai.com) · [HireFlow GitHub](https://github.com/jeedijoshua/incuxhireflow) |
| **ClassTrack** | Academic Attendance System & UML Flow | [Live Site](https://classtrack-brown.vercel.app) |

## Project Structure (Flat Root)
```text
.
├── index.html               # Home, Hero, Featured Projects, Design Process, Campus Map
├── projects.html            # Detailed Case Studies, JS Category Filter, Comparison Table
├── contact.html             # Inquiry & Feedback Form, Availability Table
├── style.css                # Shared Design System (Dark & Light Theme Variables)
├── script.js                # Theme Toggle, Mobile Nav, Project Filter, Form Preview
├── URK25CS1140.png          # Profile Portrait
├── favicon.svg              # Site Favicon
├── project-assessly.svg     # Assessly Quiz UI Preview
├── project-jeediwebdev.svg  # JeediWebDev Preview
├── project-zion.svg         # Zion Prayer Tower Preview
├── project-incuxai.svg      # IncuXai Academy Preview
├── project-classtrack.svg   # ClassTrack Attendance Flow Preview
└── README.md
```

## Running Locally
Open `index.html` directly in any modern browser, or start a local static server:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.
