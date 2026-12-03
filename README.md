# Airbnb Clone

A full-stack vacation-rental web application inspired by Airbnb. Users can sign up, list their own properties with photos and a map location, browse listings by category, search by place, and leave star-rated reviews.

**Live demo:** https://airbnb-clone-cfb7.onrender.com

> The app is hosted on a free Render instance, so the first load after a period of inactivity can take 30–50 seconds.

---

## Screenshots

<!-- Replace these with your own screenshots (save images in a /screenshots folder) -->
| Home page with category filters | Listing details with map |
|---|---|
| ![Home](screenshots/home.png) | ![Listing](screenshots/listing.png) |

| Create listing | Reviews |
|---|---|
| ![Create](screenshots/create.png) | ![Reviews](screenshots/reviews.png) |

---

## Features

- **Authentication:** sign up, log in and log out using Passport (local strategy) with session-based login
- **Listings (CRUD):** create, view, edit and delete listings with title, description, price, country, location and categories
- **Image upload:** listing photos are uploaded to Cloudinary
- **Interactive map:** each listing shows its location on a Mapbox map; coordinates are generated from the location name using LocationIQ geocoding
- **Category filters:** 22 filters (Hills, Lake, Culture, Camping, Luxe, Treehouse and more) to browse listings
- **Search:** find listings by place name
- **Reviews and ratings:** logged-in users can post star-rated reviews and delete their own
- **Authorization:** only the owner of a listing can edit or delete it, and only the author of a review can delete it
- **Price display:** toggle to show the total price with taxes
- **User profile page**
- **Flash messages** for success and error feedback, plus a custom 404 / error page
- **Responsive UI** built with Bootstrap

---

## Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | EJS (with ejs-mate layouts), HTML, CSS, JavaScript, Bootstrap, Font Awesome |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Passport.js, passport-local-mongoose, express-session, connect-mongo |
| Services | Cloudinary (image storage), Mapbox GL JS (maps), LocationIQ (geocoding) |
| Deployment | Render (app), MongoDB Atlas (database) |

---

## Project Structure

```
MAJOR_PROJECT/
├── controllers/     # Route logic for listings, reviews, users
├── init/            # Sample data scripts
├── models/          # Mongoose schemas (Listing, Review, User)
├── public/          # CSS, JS, icons
├── routers/         # Express routers
├── utils/           # Error handling helpers
├── views/           # EJS templates
├── app.js           # Entry point
├── cloudConfig.js   # Cloudinary configuration
├── middleware.js    # Auth and authorization middleware
└── package.json
```

---

## Run Locally

**Prerequisites:** Node.js, a MongoDB Atlas database, and free accounts for Cloudinary, Mapbox and LocationIQ.

1. Clone the repository
   ```bash
   git clone https://github.com/madhurigulbhile/MAJOR_PROJECT.git
   cd MAJOR_PROJECT
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root
   ```env
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   MAP_TOKEN=your_mapbox_public_token
   LOCATIONIQ_TOKEN=your_locationiq_token
   ```

4. Start the server
   ```bash
   node app.js
   ```

5. Open `http://localhost:8080`

---

## What I Learned

- Building a full-stack MVC application with Express, EJS and MongoDB
- Implementing authentication and authorization with Passport and sessions
- Handling file uploads with Cloudinary and working with third-party map and geocoding APIs
- Designing relational data (users, listings, reviews) in MongoDB with Mongoose
- Deploying a Node.js app to Render and connecting it to MongoDB Atlas, including environment variable management

---

## Author

**Madhuri Gulbhile**
B.Tech Computer Science & Engineering (Data Science), Vidyavardhini College of Engineering & Technology, Mumbai

- GitHub: [madhurigulbhile](https://github.com/madhurigulbhile)
- LinkedIn: [madhuri-gulbhile](https://linkedin.com/in/madhuri-gulbhile-964436373)