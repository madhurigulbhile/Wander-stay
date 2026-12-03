// init/fixImages.js
// Har seeded listing ko apni ALAG photo deta hai (koi photo repeat nahi hogi).
// Sirf image update karta hai. Listings delete/duplicate nahi hoti, baaki data same rehta hai.
// Chalane ka tareeka:  node init/fixImages.js
//
// Photo kaise banti hai: Picsum se, har listing ke unique "lock" number ke hisaab se.
// Kisi listing ki photo pasand na aaye to uska lock number badal do (jaise 7 -> 77),
// phir script dobara chalao: us listing ko nayi photo mil jayegi.
// Note: Picsum ki photos random nature/travel type ki hoti hain, listing se exact match nahi karti.

if (process.env.NODE_ENV != "production") {
  require("dotenv").config();
}
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

const DB_URL = process.env.ATLASDB_URL;

const items = [
  // ---------- pehli script (addListings.js) ----------
  { title: "Himalayan Pine Cottage", tags: "manali,himalaya", lock: 1 },
  { title: "Lake Pichola Heritage Room", tags: "udaipur,lake", lock: 2 },
  { title: "Backwater Houseboat Stay", tags: "kerala,houseboat", lock: 3 },
  { title: "Riverside Camp by the Ganga", tags: "rishikesh,camping", lock: 4 },
  { title: "Royal Haveli Courtyard Suite", tags: "jaipur,haveli", lock: 5 },
  { title: "Tea Estate Bungalow", tags: "munnar,tea", lock: 6 },
  { title: "Kanchenjunga View Homestay", tags: "darjeeling,kanchenjunga", lock: 7 },
  { title: "Desert Dunes Luxury Tent", tags: "jaisalmer,desert", lock: 8 },
  { title: "Apple Orchard Cabin", tags: "shimla,orchard", lock: 9 },
  { title: "Coffee Plantation Retreat", tags: "coorg,coffee", lock: 10 },
  { title: "Ghat View Room in Old Varanasi", tags: "varanasi,ghat", lock: 11 },
  { title: "Sahyadri Hills Villa with Pool", tags: "villa,swimmingpool", lock: 12 },
  { title: "Parvati Valley Riverside Hut", tags: "kasol,valley", lock: 13 },
  { title: "Strawberry Farm Cottage", tags: "strawberry,farm", lock: 14 },
  { title: "Nilgiri Tiny Home", tags: "ooty,nilgiri", lock: 15 },
  { title: "Boulder Valley Stay near Virupaksha", tags: "hampi,ruins", lock: 16 },
  { title: "Beachfront Hut at Om Beach", tags: "gokarna,beach", lock: 17 },
  { title: "Sea-View Apartment in South Mumbai", tags: "mumbai,marinedrive", lock: 18 },
  { title: "Spiti Cold Desert Guesthouse", tags: "spiti,monastery", lock: 19 },

  // ---------- doosri script (addMoreListings.js) ----------
  { title: "Tehri Lake View Cottage", tags: "tehri,lake", lock: 20 },
  { title: "Gobind Sagar Lakeside Room", tags: "dam,reservoir", lock: 21 },
  { title: "Kutch Embroidery Artisan Stay", tags: "kutch,embroidery", lock: 22 },
  { title: "Kanchipuram Silk Weavers Home", tags: "kanchipuram,silk", lock: 23 },
  { title: "Golden Temple Food Trail Stay", tags: "amritsar,goldentemple", lock: 24 },
  { title: "Awadhi Kitchen Haveli Stay", tags: "biryani,indianfood", lock: 25 },
  { title: "Wayanad Canopy Treehouse", tags: "treehouse,canopy", lock: 26 },
  { title: "Dandeli Forest Treehouse", tags: "dandeli,jungle", lock: 27 },
  { title: "Corbett Jungle Lodge", tags: "corbett,jungle", lock: 28 },
  { title: "Ranthambore Tiger Safari Camp", tags: "ranthambore,tiger", lock: 29 },
  { title: "Mehrangarh Fort View Suite", tags: "mehrangarh,jodhpur", lock: 30 },
  { title: "Kumbhalgarh Fort Heritage Stay", tags: "kumbhalgarh,fort", lock: 31 },
  { title: "Kutch Bhunga Mud Hut", tags: "kutch,mudhut", lock: 32 },
  { title: "Auroville Earth Architecture Stay", tags: "auroville,architecture", lock: 33 },
  { title: "Jog Falls Monsoon Retreat", tags: "jogfalls,waterfall", lock: 34 },
  { title: "Kodai Pine Forest Tiny Cabin", tags: "kodaikanal,pineforest", lock: 35 },
];

// Picsum: har lock number ki apni alag, hamesha same rehne wali photo (tags ignore hote hain)
const makeUrl = (tags, lock) =>
  `https://picsum.photos/seed/stay-${lock}/900/600`;

async function run() {
  await mongoose.connect(DB_URL);
  console.log("connected to DB");

  let updated = 0;
  for (const it of items) {
    const res = await Listing.updateOne(
      { title: it.title },
      {
        $set: {
          "image.url": makeUrl(it.tags, it.lock),
          "image.filename": "seed-photo-" + it.lock,
        },
      }
    );
    if (res.matchedCount) {
      updated++;
    } else {
      console.log("listing nahi mili (skip):", it.title);
    }
  }
  console.log(`done: ${updated} listings ki photo update hui`);
}

run()
  .catch((err) => console.log("ERROR:", err))
  .finally(() => mongoose.connection.close());