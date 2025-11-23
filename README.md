## Internship Recommendation System

Full-stack web application that matches students with internships based on their skills, interests, and preferences. Students can manage their profiles, view personalized recommendations, browse/search all internships, and bookmark favorites. Admins can CRUD internship postings and review student profiles.

### Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js (Express) + MongoDB (Mongoose)
- **Auth:** JWT-based email/password with student & admin roles
- **Recommendation:** Content-based skill matching with bonus weights for preferred domain/location

### Features
- Authentication with role-aware routing
- Student profile management (skills, education, preferences, resume)
- Internship search, filters (location, domain, duration) & bookmarking
- Recommendation dashboard highlighting top matches
- Internship detail pages
- Admin dashboard for managing postings and viewing student profiles
- Add/Edit internship form with required skills parsing

### Local Development
1. **Backend**
   ```bash
   cd server
   cp .env.example .env   # update Mongo URI + JWT secret
   npm install
   npm run dev
   ```
2. **Frontend**
   ```bash
   cd client
   cp .env.example .env   # set VITE_API_URL=http://localhost:5000
   npm install
   npm run dev
   ```

Visit `http://localhost:5173` for the UI. Ensure MongoDB is running before starting the server.
