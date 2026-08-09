const mongoose = require('mongoose');

let listingSchema = mongoose.Schema({
  title: {
    type: String,
    // required: true,
  },
  description: {
    type: String,
  },
  image: {
    filename: {
        type: String
    },
    url: {
        type: String,
        set: (v) =>
        v == ''
        ? 'https://unsplash.com/photos/a-painting-of-a-river-surrounded-by-pink-flowers-ZWg3KmVdtVw'
        : v,
    },
  },
  
  price: {
    type: Number,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
