# Northern Grind Coffee Roasters ☕
A responsive one-page coffee shop built with **HTML, CSS, JavaScript and Vue.js 3** (CDN + Options API).

This is our front-end final project. It follows the approach of the class sample
([vue.js-basic-app](https://github.com/anmarjarjees/vue.js-basic-app)) and the **Vue Mastery "Intro to Vue 3"** video series.
It covers **all of lessons 1 to 9** (required) and **lessons 10 and 11** (bonus).

> Northern Grind is a fictional store. The logo is an original SVG drawing; the coffee bag pictures are product mockups made for this project.

## Features
- Product page for the *Muskoka Morning Blend*, with 3 roasts and 3 bag sizes
- Live price (with a 15% sale) and stock messages for each roast
- Cart in the header, with add and remove buttons
- "Bean Club member" switch that changes the shipping cost (a prop)
- Review form with validation, plus a list of reviews
- Responsive layout: phone (hamburger menu) → tablet → desktop (sidebar)

## How to run it
No installation is needed: Vue is loaded from the CDN.
1. Clone the repository (see the team steps below).
2. Open `index.html` in a browser, or right-click it in VS Code → **Open with Live Server**.

You need an internet connection, because Vue is loaded from `unpkg.com`.

## Project structure
```
northern-grind/
├── index.html                  # page layout + root template, mounts the app
├── css/
│   └── styles.css              # mobile-first responsive styles (Grid, Flexbox, media queries)
├── js/
│   ├── main.js                 # Vue.createApp() - root data, cart, events
│   └── components/
│       ├── ProductDisplay.js   # main component (lessons 3 to 10)
│       ├── ProductDetails.js   # small component with a prop (lesson 9 challenge)
│       ├── ReviewForm.js       # form with v-model (lesson 11)
│       └── ReviewList.js       # displays the reviews (lesson 11)
└── img/                        # SVG logo + 3 coffee bag pictures (one per roast)
```

## Where each Vue Mastery lesson is used
| # | Lesson | Where to find it |
|---|--------|------------------|
| 1 | Intro to Vue 3 | Vue 3 loaded from the CDN in `index.html` |
| 2 | Creating the Vue App | `Vue.createApp({...})` in `main.js`, `app.mount('#app')` at the end of `index.html`, `{{ }}` interpolation |
| 3 | Attribute Binding | `:src`, `:alt`, `:href`, `:disabled`, `:aria-expanded` (logo, product image, brew-guide link, buttons) |
| 4 | Conditional Rendering | `v-if` / `v-else-if` / `v-else` for stock messages, `v-show` for the "ON SALE" badge |
| 5 | List Rendering | `v-for` with `:key` for the nav links, product details, roasts, sizes, sidebar reasons, brew steps and reviews |
| 6 | Event Handling | `@click` (cart buttons, sizes, mobile menu), `@mouseover` (roast preview), methods |
| 7 | Class & Style Binding | `:style="{ backgroundColor }"` for the roast circles; `:class` object syntax (`active`, `out-of-stock-img`, `disabled-button`, `open`) and array syntax (size buttons) |
| 8 | Computed Properties | `title`, `image`, `inventory`, `inStock`, `price`, `regularPrice`, `shipping`, `inCartCount`, `year` |
| 9 | Components & Props | `app.component('product-display')` with the `premium` and `cart` props; `product-details` with the `details` prop |
| 10 | Communicating Events *(bonus)* | `this.$emit('add-to-cart', id)` → `@add-to-cart="updateCart"` in the root app; `review-submitted` |
| 11 | Forms & v-model *(bonus)* | `review-form`: `v-model`, `.trim`, `.number`, `@submit.prevent`, validation |

## Responsive design
The CSS is written **mobile-first** and uses no framework:
- **Below 768px:** one column, with a hamburger menu toggled by Vue (`menuOpen`)
- **768px and up:** horizontal nav; the product image and info side by side; reviews in 2 columns
- **1024px and up:** CSS Grid layout with the main content next to a sticky sidebar

## Team workflow (GitHub)
**Team coordinator**
```bash
cd northern-grind
git init
git add .
git commit -m "Initial commit: Northern Grind Vue project"
git branch -M main
git remote add origin https://github.com/<coordinator-username>/northern-grind.git
git push -u origin main
```
Then go to **Settings → Collaborators** and add each team member. Submit this repository link.

**Every other team member:** each of you needs the project on your own GitHub account.
- Click **Fork** on the coordinator's repository, then clone **your fork**:
```bash
git clone https://github.com/<your-username>/northern-grind.git
```
- To get the latest changes later: `git pull` (or click **Sync fork** on GitHub).

## Team
| Name | Role |
|------|------|
| _Name 1_ | Team coordinator |
| _Name 2_ | |
| _Name 3_ | |

## References
- Class sample: https://github.com/anmarjarjees/vue.js-basic-app
- Vue Mastery – Intro to Vue 3 (YouTube series, lessons 1–11)
- Vue.js documentation: https://vuejs.org/guide/introduction.html
