# Northern Grind Coffee Roasters 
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



## Project structure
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



## References
- Class sample: https://github.com/anmarjarjees/vue.js-basic-app
- Vue Mastery – Intro to Vue 3 (YouTube series, lessons 1–11)
- Vue.js documentation: https://vuejs.org/guide/introduction.html
