// init/addMoreListings.js
// Un filters ke liye listings jodta hai jinme abhi koi listing nahi hai:
// Dam, Attire, Foods, Treehouse, National Parks, Castles, Earth Homes
// (+ Waterfall aur Tiny Homes mein ek-ek extra).
// Purani listings delete NAHI hoti, aur koi existing file change nahi hoti.
// Chalane ka tareeka:  node init/addMoreListings.js

if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const DB_URL = process.env.ATLASDB_URL;
const DEMO_PASSWORD = "Demo@1234";

// Wahi 5 demo users jo addListings.js ne banaye the
const users = [
  { username: "aarav_travels", email: "aarav@example.com", fName: "Aarav", lName: "Sharma" },
  { username: "priya_stays", email: "priya@example.com", fName: "Priya", lName: "Nair" },
  { username: "rohan_explorer", email: "rohan@example.com", fName: "Rohan", lName: "Mehta" },
  { username: "sneha_hosts", email: "sneha@example.com", fName: "Sneha", lName: "Kulkarni" },
  { username: "kabir_getaways", email: "kabir@example.com", fName: "Kabir", lName: "Singh" },
];

// Photo links (Unsplash). Koi photo toot-ti ya match na kare to Edit page se badal dena.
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
  food: img("photo-1504674900247-0877df9cc836"),
  forest: img("photo-1448375240586-882707db888b"),
};

// coordinates = [longitude, latitude]
// category ke naam bilkul filter bar jaise hain (Castles sahi spelling ke saath)
const listings = [
  // ---- Dam ----
  {
    title: "Tehri Lake View Cottage",
    description:
      "Cottage overlooking the Tehri Dam reservoir with water sports nearby, sunrise views and simple Garhwali meals.",
    price: 3600,
    location: "New Tehri",
    country: "India",
    coordinates: [78.48, 30.377],
    category: ["Dam", "Lake", "Hills"],
    photo: "lake",
    owner: 0,
  },
  {
    title: "Gobind Sagar Lakeside Room",
    description:
      "Peaceful room near the Bhakra Dam and Gobind Sagar lake, with boating, a quiet garden and a dhaba-style dinner.",
    price: 2800,
    location: "Bilaspur",
    country: "India",
    coordinates: [76.4326, 31.4106],
    category: ["Dam", "Lake"],
    photo: "lake",
    owner: 1,
  },
  // ---- Attire ----
  {
    title: "Kutch Embroidery Artisan Stay",
    description:
      "Stay with a family of embroidery artisans. Learn mirror work, shop handmade Kutchi textiles and try traditional attire.",
    price: 2700,
    location: "Bhuj",
    country: "India",
    coordinates: [69.6669, 23.242],
    category: ["Attire", "Culture"],
    photo: "desert",
    owner: 2,
  },
  {
    title: "Kanchipuram Silk Weavers Home",
    description:
      "Homestay in a weaving neighbourhood. Watch silk sarees being woven on handlooms and visit nearby temples.",
    price: 3200,
    location: "Kanchipuram",
    country: "India",
    coordinates: [79.7036, 12.8342],
    category: ["Attire", "Culture", "Temple"],
    photo: "villa",
    owner: 3,
  },
  // ---- Foods ----
  {
    title: "Golden Temple Food Trail Stay",
    description:
      "Comfortable room near the Golden Temple with a guided street-food walk, langar visit and lassi breakfast.",
    price: 3000,
    location: "Amritsar",
    country: "India",
    coordinates: [74.8723, 31.634],
    category: ["Foods", "Culture", "Temple"],
    photo: "food",
    owner: 4,
  },
  {
    title: "Awadhi Kitchen Haveli Stay",
    description:
      "Old-city haveli room with an Awadhi cooking class, kebab trail and biryani dinner included.",
    price: 3900,
    location: "Lucknow",
    country: "India",
    coordinates: [80.9462, 26.8467],
    category: ["Foods", "Culture"],
    photo: "food",
    owner: 0,
  },
  // ---- Treehouse ----
  {
    title: "Wayanad Canopy Treehouse",
    description:
      "Treehouse among tall trees with a hanging bridge, bird watching at dawn and a spice-garden walk.",
    price: 6200,
    location: "Wayanad",
    country: "India",
    coordinates: [76.083, 11.6854],
    category: ["Treehouse", "Tropical", "Amazing Views"],
    photo: "forest",
    owner: 1,
  },
  {
    title: "Dandeli Forest Treehouse",
    description:
      "Treehouse inside a forest reserve. Jungle safari, river rafting nearby and a bonfire dinner.",
    price: 5400,
    location: "Dandeli",
    country: "India",
    coordinates: [74.6176, 15.2562],
    category: ["Treehouse", "Camping", "National Parks"],
    photo: "forest",
    owner: 2,
  },
  // ---- National Parks ----
  {
    title: "Corbett Jungle Lodge",
    description:
      "Lodge on the edge of Corbett National Park with jeep safaris, a naturalist guide and riverside walks.",
    price: 7800,
    location: "Ramnagar",
    country: "India",
    coordinates: [79.1286, 29.3919],
    category: ["National Parks", "Countryside", "Trending"],
    photo: "forest",
    owner: 3,
  },
  {
    title: "Ranthambore Tiger Safari Camp",
    description:
      "Tented camp close to Ranthambore National Park, with safari bookings, local Rajasthani food and night sky views.",
    price: 8400,
    location: "Sawai Madhopur",
    country: "India",
    coordinates: [76.5026, 26.0173],
    category: ["National Parks", "Camping", "Luxe"],
    photo: "camp",
    owner: 4,
  },
  // ---- Castles ----
  {
    title: "Mehrangarh Fort View Suite",
    description:
      "Suite in a restored blue-city haveli with direct views of Mehrangarh Fort, rooftop dinner and a heritage walk.",
    price: 9200,
    location: "Jodhpur",
    country: "India",
    coordinates: [73.0189, 26.2979],
    category: ["Castles", "Culture", "Luxe"],
    photo: "villa",
    owner: 0,
  },
  {
    title: "Kumbhalgarh Fort Heritage Stay",
    description:
      "Heritage property near Kumbhalgarh Fort and its long wall, with sunset walks and traditional Mewari meals.",
    price: 7100,
    location: "Kumbhalgarh",
    country: "India",
    coordinates: [73.58, 25.153],
    category: ["Castles", "Hills", "Culture"],
    photo: "villa",
    owner: 1,
  },
  // ---- Earth Homes ----
  {
    title: "Kutch Bhunga Mud Hut",
    description:
      "Traditional round mud hut (bhunga) with painted walls, natural cooling and craft workshops in the village.",
    price: 2500,
    location: "Hodka",
    country: "India",
    coordinates: [69.68, 23.73],
    category: ["Earth Homes", "Culture", "Countryside"],
    photo: "desert",
    owner: 2,
  },
  {
    title: "Auroville Earth Architecture Stay",
    description:
      "Eco-stay built with compressed earth blocks, surrounded by gardens, close to the Matrimandir and quiet cycling roads.",
    price: 3700,
    location: "Auroville",
    country: "India",
    coordinates: [79.8083, 12.005],
    category: ["Earth Homes", "Tropical", "Trending"],
    photo: "tiny",
    owner: 3,
  },
  // ---- Extra: Waterfall ----
  {
    title: "Jog Falls Monsoon Retreat",
    description:
      "Room with a view of the Sharavathi valley, a short walk to Jog Falls and hot filter coffee on the balcony.",
    price: 3300,
    location: "Jog Falls",
    country: "India",
    coordinates: [74.8125, 14.229],
    category: ["Waterfall", "Valley", "Tropical"],
    photo: "waterfall",
    owner: 4,
  },
  // ---- Extra: Tiny Homes ----
  {
    title: "Kodai Pine Forest Tiny Cabin",
    description:
      "Compact wooden cabin in a pine forest with a loft bed, a deck and a short walk to Kodai Lake.",
    price: 3500,
    location: "Kodaikanal",
    country: "India",
    coordinates: [77.4892, 10.2381],
    category: ["Tiny Homes", "Hills", "Lake"],
    photo: "tiny",
    owner: 0,
  },
];

async function run() {
  await mongoose.connect(DB_URL);
  console.log("connected to DB");

  // Users: jo pehle se hain unhe use karega, jo nahi hain unhe banayega
  const userDocs = [];
  for (const u of users) {
    let doc = await User.findOne({ username: u.username });
    if (!doc) {
      doc = await User.register(new User(u), DEMO_PASSWORD);
      console.log("user created:", u.username);
    }
    userDocs.push(doc);
  }

  // Listings: jo title pehle se hai usko skip karega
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