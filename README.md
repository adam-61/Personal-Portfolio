# Saiful Islam Menon — Personal Portfolio

A responsive, single-page personal portfolio built with **HTML, CSS and vanilla JavaScript** — no frameworks, no build step. It presents my background, skills, education and featured projects as an Information Technology student focused on Python, Django and frontend development.

Live link - https://neon-kringle-1b92b0.netlify.app

![Portfolio landing page](screenshots/landing.png)

## Features

- **Hero section** with profile photo, professional title, short bio and *Hire Me / View Projects / Download CV* buttons
- **About, Skills, Education & Training** sections, with skills grouped by category and shown as animated progress bars
- **Project showcase** with 6 projects, screenshots, tech stacks, GitHub links and category filtering
- **Contact section** with email (copy button), GitHub and LinkedIn links, and a validated contact form that opens the visitor's email client with the message pre-filled
- **Dark / Light theme** toggle, remembered between visits and applied before the page paints to avoid flashing
- **Bio presets** — switch between three short bio versions (Balanced, Hardware, Recruiter)
- **Scroll-reveal animations**, smooth scrolling, hover effects and a custom cursor on desktop
- **Fully responsive** for mobile, tablet and desktop, with a mobile navigation menu
- **Downloadable PDF CV**
- Accessibility basics: semantic HTML, ARIA labels, form focus states and `prefers-reduced-motion` support

## Screenshots

| Projects | Contact |
|---|---|
| ![Projects section](screenshots/projects.png) | ![Contact section](screenshots/contact.png) |

## Featured Projects

| Project | Stack | Repository |
|---|---|---|
| Student Management Dashboard | React, Vite, React Query, Context API | [View](https://github.com/adam-61/Student-Management-Dashboard-Using-React) |
| Task Manager with API Integration | HTML, CSS, JavaScript, Fetch API | [View](https://github.com/adam-61/Task-Manager-with-API-Integration) |
| FoodieExpress Landing Page | HTML, Tailwind CSS | [View](https://github.com/adam-61/Food-delivery-landing-page) |
| Personal Expense Tracker | HTML, CSS, JavaScript, localStorage | [View](https://github.com/adam-61/Personal-Expense-Tracker) |
| Mini Bank Management System API | Python, Django, DRF, PostgreSQL | [View](https://github.com/adam-61/Mini-Bank-Management-System-API) |
| Property Rental Management System | Python, Django, HTML/CSS | [View](https://github.com/adam-61/Property-Rental-Management-System) |

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties for theming, Grid, Flexbox, animations and media queries
- **JavaScript (ES6+)** — theme toggle, filtering, scroll observers, form validation
- **Google Fonts** — typography

## Project Structure

```
Portfolio-saiful/
├── index.html              # Main page
├── css/
│   └── style.css           # Layout, themes, animations, responsive styles
├── js/
│   └── script.js           # All interactivity
├── assets/
│   ├── profile.jpg         # Profile photo
│   ├── Saiful-Islam-Menon-CV.pdf    # Downloadable CV
│   ├── Saiful-Islam-Menon-CV.html   # Printable CV source
│   └── projects/           # Project screenshots
├── screenshots/            # Images used in this README
└── README.md
```

## Run Locally

No installation is needed.

```bash
git clone https://github.com/adam-61/Personal-Portfolio
cd Personal-Portfolio
```

Then open `index.html` in your browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deployment

### GitHub Pages
1. Push this project to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://github.com/adam-61/Personal-Portfolio` within a minute or two.

## Customization

- **Colors and fonts:** edit the CSS variables at the top of `css/style.css`.
- **Projects:** duplicate a `project-card` block in `index.html`, then update the `data-category`, image, links and tech tags.
- **Contact form:** it uses a `mailto:` link. To receive messages without opening an email client, connect it to a service such as Formspree or EmailJS.

## Contact

- **Email:** saifulmenon61@gmail.com
- **GitHub:** [github.com/adam-61](https://github.com/adam-61)
- **LinkedIn:** [saiful-menon-69a8a1201](https://www.linkedin.com/in/saiful-menon-69a8a1201/)

---

© 2026 Saiful Islam Menon. Built with HTML, CSS and JavaScript.
