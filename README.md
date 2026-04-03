# SocialApp — Full Stack Social Feed

A mini social media platform built with React.js, Node.js, Express, and MongoDB.

## Features

- Signup / Login with JWT authentication
- Create posts with text, image, or both
- Public feed with posts from all users (paginated)
- Like and unlike posts
- Comment on posts
- Delete your own posts
- Image upload via Cloudinary

---

## Tech Stack

- **Frontend:** React.js + Material UI
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas
- **Image Hosting:** Cloudinary
- **Deployment:** Frontend on Vercel/Netlify, Backend on Render

---

## Project Structure

```
social-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Post.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── posts.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── upload.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── index.js
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── CreatePost.js
    │   │   ├── PostCard.js
    │   │   └── CommentSection.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── LoginPage.js
    │   │   ├── SignupPage.js
    │   │   └── FeedPage.js
    │   ├── App.js
    │   └── index.js
    └── package.json
```

---

## Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Cloudinary account

### Backend

```bash
cd backend
npm install
```

Create a `.env` file (use `.env.example` as reference):

```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/socialapp
JWT_SECRET=your_super_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file:

```
REACT_APP_API_URL=http://localhost:5000/api
```

```bash
npm start
```

---

## Deployment

### Backend → Render
1. Push repo to GitHub
2. Create a new Web Service on Render pointing to the `backend/` folder
3. Set all environment variables in Render dashboard
4. Build command: `npm install` | Start command: `node server.js`

### Frontend → Vercel
1. Import repo on Vercel, set root directory to `frontend/`
2. Add environment variable: `REACT_APP_API_URL=https://your-render-backend.onrender.com/api`
3. Deploy

### Database → MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Whitelist all IPs (`0.0.0.0/0`) for Render compatibility
3. Copy the connection string to `MONGO_URI`

---

## MongoDB Collections

Only two collections are used:
- `users` — stores user accounts
- `posts` — stores posts with embedded comments

---

## API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Login and get JWT |
| GET | `/api/auth/me` | Get current user (auth required) |

### Posts
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/posts?page=1` | Get paginated feed |
| POST | `/api/posts` | Create post (auth required) |
| PUT | `/api/posts/:id/like` | Toggle like (auth required) |
| POST | `/api/posts/:id/comment` | Add comment (auth required) |
| DELETE | `/api/posts/:id` | Delete own post (auth required) |
