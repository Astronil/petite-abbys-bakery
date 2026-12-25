// Everything about the bakery lives here. Items marked SAMPLE are stand-ins: replace them with the real details.
export const site = {
  name: "Petite Abby's Grand Bakery",
  address: ['123 Buttercream Lane', 'Okotoks, Alberta'], // SAMPLE street; add the postal code too
  phone: '(403) 555-0123', // SAMPLE
  email: 'hello@example.com', // SAMPLE
  hours: [['Every day', 'Open 24/7']],
  // SAMPLE: replace with the bakery's own profile links.
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
}

// SAMPLE story, introduction and quote. The portrait is public/images/abby.webp.
export const story = [
  'Some stories begin with “once upon a time”. Ours begins with a wooden spoon, a slightly too full mixing bowl and the smell of vanilla drifting under the kitchen door.',
  'Petite Abby’s Grand Bakery is a small place in Okotoks with a grand idea: that something baked by hand can turn an ordinary afternoon into one you remember. So we whisk, we pipe, we fuss over the sprinkles, and we save the wobbly ones for ourselves.',
  'Pull up a chair. There is always room for one more, and usually for one more slice.',
]
export const baker = {
  name: 'Abby',
  role: 'Head baker and chief sprinkle officer',
  intro: [
    'Abby believes that every cake deserves a swirl, every swirl deserves a sprinkle, and nobody should have to choose between a cupcake and a macaron.',
    'Most days, Abby has a piping bag in one hand and a cup of tea going cold in the other, humming to the oven and saving the corner brownies for people who ask nicely.',
  ],
  quote: 'If there’s flour on my nose, it’s going to be a good day.',
}

export const photo = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`

export const money = (n) => new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' }).format(n)

// Sample notes. Replace with real customer feedback, and remove the "Sample note" label in Home.jsx.
export const reviews = [
  { text: 'The strawberry cupcakes disappeared before the candles were even lit. I have been asked to bring them to everything, forever.', who: 'A happy customer', what: 'Strawberry Dream Cupcakes' },
  { text: 'It looked almost too pretty to cut. Then we cut it, and nobody spoke for five whole minutes.', who: 'A happy customer', what: 'Vanilla Cloud Cake' },
  { text: 'I came in for one croissant and left with a pink box and a very good mood.', who: 'A happy customer', what: 'A little bit of everything' },
]
