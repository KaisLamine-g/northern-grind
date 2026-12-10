/*
    Northern Grind Coffee Roasters - main.js
    =========================================
    LESSON 2 - Creating the Vue App
    *******************************
    Vue.createApp() receives an "options object" (Options API):
        data()    => the reactive data of the ROOT app
        methods   => functions we can call from the template
        computed  => values calculated from the data (Lesson 8)

    IMPORTANT: we only CREATE the app here.
    The components (js/components/*.js) are registered on "app" afterwards,
    and the app is mounted at the very end of index.html: app.mount('#app')
*/

const app = Vue.createApp({
    data() {
        return {
            brand: 'Northern Grind',
            logo: './img/logo.svg',

            // Is the visitor a "Bean Club" member? Passed to <product-display> as a PROP (Lesson 9)
            premium: false,

            // Lesson 10: the cart is now an ARRAY of variant ids (not just a number),
            // so we know WHICH roast was added.
            cart: [],
            cartBump: false,

            // Responsive navigation (mobile menu open/closed)
            menuOpen: false,
            navLinks: [
                { text: 'Home', href: '#home' },
                { text: 'Shop', href: '#shop' },
                { text: 'About', href: '#about' },
                { text: 'Brew Guide', href: '#brew' },
                { text: 'Contact', href: '#contact' }
            ],

            reasons: [
                { title: 'Fresh:', text: 'Every bag is roasted the same week it ships. No old beans on a shelf.' },
                { title: 'Fair:', text: 'We buy directly from small farms and pay above fair-trade prices.' },
                { title: 'Local:', text: 'Roasted in small batches in Ontario and delivered by bike in town.' }
            ],

            brewSteps: [
                'Use 15 g of coffee for every 250 ml of water.',
                'Heat the water to about 93 °C (just off the boil).',
                'Bloom the grounds with a splash of water for 30 seconds.',
                'Pour the rest slowly and brew for 3 to 4 minutes.'
            ]
        }
    }, // end data()

    methods: {
        /*
            LESSON 10 - Communicating Events:
            The child component does: this.$emit('add-to-cart', id)
            index.html listens with:  @add-to-cart="updateCart"
            So "id" arrives here as the parameter.
        */
        updateCart(id) {
            this.cart.push(id);
            this.bumpCart();
        },
        removeFromCart(id) {
            // remove only ONE item of this variant (the last one added)
            const index = this.cart.lastIndexOf(id);
            if (index > -1) {
                this.cart.splice(index, 1);
                this.bumpCart();
            }
        },
        // a tiny animation on the cart badge (class binding in index.html)
        bumpCart() {
            this.cartBump = true;
            setTimeout(() => { this.cartBump = false; }, 300);
        }
    }, // end methods

    computed: {
        // LESSON 8 - Computed Properties: used in the footer
        year() {
            return new Date().getFullYear();
        }
    }
}); // end Vue.createApp()
