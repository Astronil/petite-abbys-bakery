// Everything about the bakery that needs replacing with real details lives here.
export const site = {
  name: "Petite Abby's Grand Bakery",
  address: ['[Street address]', '[Town, region and postcode]'],
  phone: '[Phone number]',
  email: '[Email address]',
  hours: [
    ['Monday', '[Hours]'],
    ['Tuesday to Friday', '[Hours]'],
    ['Saturday', '[Hours]'],
    ['Sunday', '[Hours]'],
  ],
  // Replace with the bakery's own profile links.
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
}

export const photo = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`

export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

// Sample notes. Replace with real customer feedback, and remove the "Sample note" label in Home.jsx.
export const reviews = [
  { text: 'The strawberry cupcakes disappeared before the candles were even lit. I have been asked to bring them to everything, forever.', who: '[Customer name]', what: 'Strawberry Dream Cupcakes' },
  { text: 'It looked almost too pretty to cut. Then we cut it, and nobody spoke for five whole minutes.', who: '[Customer name]', what: 'Vanilla Cloud Cake' },
  { text: 'I came in for one croissant and left with a pink box and a very good mood.', who: '[Customer name]', what: 'A little bit of everything' },
]
