// init/addListings.js
// Naya alag script: demo users + listings ADD karta hai.
// Purani listings delete NAHI karta, aur kisi existing file ko change nahi karta.
// Chalane ka tareeka:  node init/addListings.js

if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const DB_URL = process.env.ATLASDB_URL;

// Demo users (login karke test bhi kar sakti ho)
const DEMO_PASSWORD = "Demo@1234";
const users = [
  { username: "aarav_travels", email: "aarav@example.com", fName: "Aarav", lName: "Sharma" },
  { username: "priya_stays", email: "priya@example.com", fName: "Priya", lName: "Nair" },
  { username: "rohan_explorer", email: "rohan@example.com", fName: "Rohan", lName: "Mehta" },
  { username: "sneha_hosts", email: "sneha@example.com", fName: "Sneha", lName: "Kulkarni" },
  { username: "kabir_getaways", email: "kabir@example.com", fName: "Kabir", lName: "Singh" },
];

// Photo links (Unsplash). Koi photo toot-ti dikhe to uska link badal dena.
const img = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=60`;
const PHOTOS = {
  hills: img("photo-1506905925346-21bda4d32df4"),
  lake: img("photo-1501785888041-af3ef285b470"),
  waterfall: img("photo-1433086966358-54859d0ed716"),
  beach: img("photo-1507525428034-b723cf961d3e"),
  cabin: img("photo-1510798831971-661eb04b3739"),
  pool: img("photo-1566073771259-6a8506099945"),
  villa: img("photo-1564013799919-ab600027ffc6"),
  desert: img("photo-1509316785289-025f5b846b35"),
  camp: img("photo-1504280390367-361c6d9f38f4"),
  city: img("photo-1449824913935-59a10b8d2000"),
  tiny: img("photo-1449158743715-0a90ebb6d2d8"),
};

// coordinates = [longitude, latitude]
// category ke naam bilkul filter bar jaise hain
const listings = [
  {
    title: "Himalayan Pine Cottage",
    description:
      "Wooden cottage with a balcony facing snow-capped peaks. Bonfire evenings and home-cooked Himachali meals included.",
    price: 3800,
    location: "Manali",
    country: "India",
    coordinates: [77.1892, 32.2396],
    category: ["Hills", "Amazing Views"],
    photo: "hills",
    owner: 0,
  },
  {
    title: "Lake Pichola Heritage Room",
    description:
      "Quiet heritage room with a lake view, rooftop breakfast and a short walk to the City Palace.",
    price: 7200,
    location: "Udaipur",
    country: "India",
    coordinates: [73.7125, 24.5854],
    category: ["Lake", "Culture", "Luxe"],
    photo: "lake",
    owner: 1,
  },
  {
    title: "Backwater Houseboat Stay",
    description:
      "Private houseboat with 2 bedrooms, a chef on board and sunset cruises through the Alleppey backwaters.",
    price: 9500,
    location: "Alleppey",
    country: "India",
    coordinates: [76.3388, 9.4981],
    category: ["Lake", "Tropical"],
    photo: "lake",
    owner: 2,
  },
  {
    title: "Riverside Camp by the Ganga",
    description:
      "Comfortable tents on the riverbank. Yoga mornings, rafting nearby and campfire dinners.",
    price: 2200,
    location: "Rishikesh",
    country: "India",
    coordinates: [78.2676, 30.0869],
    category: ["Camping", "Amazing Views"],
    photo: "camp",
    owner: 3,
  },
  {
    title: "Royal Haveli Courtyard Suite",
    description:
      "Restored haveli with a painted courtyard, traditional Rajasthani thali and a guide for old-city walks.",
    price: 6400,
    location: "Jaipur",
    country: "India",
    coordinates: [75.7873, 26.9124],
    category: ["Culture", "Luxe", "Iconic Cities"],
    photo: "villa",
    owner: 4,
  },
  {
    title: "Tea Estate Bungalow",
    description:
      "Colonial-style bungalow inside a tea estate with misty mornings, plantation walks and fresh tea tasting.",
    price: 5200,
    location: "Munnar",
    country: "India",
    coordinates: [77.0595, 10.0889],
    category: ["Hills", "Countryside"],
    photo: "hills",
    owner: 0,
  },
  {
    title: "Kanchenjunga View Homestay",
    description:
      "Family-run homestay with sunrise views of Kanchenjunga, momos for dinner and toy train rides nearby.",
    price: 3100,
    location: "Darjeeling",
    country: "India",
    coordinates: [88.2663, 27.036],
    category: ["Hills", "Top Of The World", "Amazing Views"],
    photo: "hills",
    owner: 1,
  },
  {
    title: "Desert Dunes Luxury Tent",
    description:
      "Air-conditioned luxury tent near the Sam sand dunes with camel safari, folk music and stargazing.",
    price: 8800,
    location: "Jaisalmer",
    country: "India",
    coordinates: [70.9083, 26.9157],
    category: ["Camping", "Luxe", "Culture"],
    photo: "desert",
    owner: 2,
  },
  {
    title: "Apple Orchard Cabin",
    description:
      "Cozy cabin surrounded by apple orchards. Fireplace, deck seating and a short drive to Mall Road.",
    price: 4300,
    location: "Shimla",
    country: "India",
    coordinates: [77.1734, 31.1048],
    category: ["Hills", "Countryside"],
    photo: "cabin",
    owner: 3,
  },
  {
    title: "Coffee Plantation Retreat",
    description:
      "Stay inside a working coffee plantation. Guided estate walks, waterfalls nearby and local Kodava food.",
    price: 4900,
    location: "Coorg",
    country: "India",
    coordinates: [75.7382, 12.4244],
    category: ["Countryside", "Waterfall", "Tropical"],
    photo: "waterfall",
    owner: 4,
  },
  {
    title: "Ghat View Room in Old Varanasi",
    description:
      "Simple, clean room with a Ganga ghat view. Watch the evening aarti from the terrace.",
    price: 2600,
    location: "Varanasi",
    country: "India",
    coordinates: [82.9739, 25.3176],
    category: ["Temple", "Culture", "Iconic Cities"],
    photo: "city",
    owner: 0,
  },
  {
    title: "Sahyadri Hills Villa with Pool",
    description:
      "Private villa with a pool, 3 bedrooms and a monsoon-ready lawn. Perfect for a weekend away from Mumbai.",
    price: 11500,
    location: "Lonavala",
    country: "India",
    coordinates: [73.4062, 18.7546],
    category: ["Luxe", "Hills", "Trending"],
    photo: "pool",
    owner: 1,
  },
  {
    title: "Parvati Valley Riverside Hut",
    description:
      "Rustic hut beside the Parvati river with a cafe on site. Great base for treks around Kasol.",
    price: 1800,
    location: "Kasol",
    country: "India",
    coordinates: [77.315, 32.01],
    category: ["Valley", "Camping", "Hills"],
    photo: "camp",
    owner: 2,
  },
  {
    title: "Strawberry Farm Cottage",
    description:
      "Cottage on a strawberry farm with valley views, fresh farm breakfast and sunrise point close by.",
    price: 4600,
    location: "Mahabaleshwar",
    country: "India",
    coordinates: [73.657, 17.9237],
    category: ["Valley", "Countryside", "Amazing Views"],
    photo: "cabin",
    owner: 3,
  },
  {
    title: "Nilgiri Tiny Home",
    description:
      "Compact tiny home in the Nilgiri hills, with a glass wall, tea garden walks and a toy train nearby.",
    price: 3400,
    location: "Ooty",
    country: "India",
    coordinates: [76.695, 11.4102],
    category: ["Tiny Homes", "Hills"],
    photo: "tiny",
    owner: 4,
  },
  {
    title: "Boulder Valley Stay near Virupaksha",
    description:
      "Homestay among ancient boulders and ruins, with sunset views over the Tungabhadra and bicycle rentals.",
    price: 2900,
    location: "Hampi",
    country: "India",
    coordinates: [76.46, 15.335],
    category: ["Culture", "Temple", "Valley"],
    photo: "villa",
    owner: 0,
  },
  {
    title: "Beachfront Hut at Om Beach",
    description:
      "Simple beach hut a few steps from the sand. Fresh seafood cafes, quiet sunsets and clean showers.",
    price: 2400,
    location: "Gokarna",
    country: "India",
    coordinates: [74.3188, 14.5479],
    category: ["Tropical", "Amazing Views"],
    photo: "beach",
    owner: 1,
  },
  {
    title: "Sea-View Apartment in South Mumbai",
    description:
      "Modern 1BHK with a sea view, fast Wi-Fi and a short walk to Marine Drive and the Gateway of India.",
    price: 6800,
    location: "Mumbai",
    country: "India",
    coordinates: [72.8777, 19.076],
    category: ["Iconic Cities", "Trending", "Luxe"],
    photo: "city",
    owner: 2,
  },
  {
    title: "Spiti Cold Desert Guesthouse",
    description:
      "Mud-brick guesthouse in the cold desert with monastery visits, clear night skies and warm Tibetan food.",
    price: 3300,
    location: "Kaza",
    country: "India",
    coordinates: [78.0714, 32.2276],
    category: ["Top Of The World", "Culture", "Amazing Views"],
    photo: "hills",
    owner: 3,
  },
];

async function run() {
  await mongoose.connect(DB_URL);
  console.log("connected to DB");

  // 1) Users banao (jo pehle se hain unko dobara nahi banayega)
  const userDocs = [];
  for (const u of users) {
    let doc = await User.findOne({ username: u.username });
    if (!doc) {
      doc = await User.register(new User(u), DEMO_PASSWORD);
      console.log("user created:", u.username);
    }
    userDocs.push(doc);
  }

  // 2) Listings jodo (jo title pehle se hai usko skip karega)
  let added = 0;
  for (const l of listings) {
    const exists = await Listing.findOne({ title: l.title });
    if (exists) continue;
    await Listing.create({
      title: l.title,
      description: l.description,
      image: { url: PHOTOS[l.photo], filename: "seed-" + l.photo },
      price: l.price,
      location: l.location,
      country: l.country,
      geometry: { type: "Point", coordinates: l.coordinates },
      category: l.category,
      owner: userDocs[l.owner]._id,
    });
    added++;
  }
  console.log(`done: ${added} listings added`);
}

run()
  .catch((err) => console.log("ERROR:", err))
  .finally(() => mongoose.connection.close());