# Q2 — Blog Application API with Relationships

A RESTful API for a blogging platform with Users, Posts, and Comments — demonstrating MongoDB relationships using ObjectId references and Mongoose `populate`.

---

## 🗂 Folder Structure

```
Q2-BlogAPI/
├── models/
│   ├── User.js
│   ├── Post.js
│   └── Comment.js
├── controllers/
│   ├── userController.js
│   ├── postController.js
│   └── commentController.js
├── routes/
│   ├── userRoutes.js
│   ├── postRoutes.js
│   └── commentRoutes.js
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## ⚙️ Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Edit `.env`:
```
PORT=5001
MONGO_URI=mongodb://localhost:27017/blogDB
```

### 3. Start the server
```bash
npm run dev   # development
npm start     # production
```

---

## 📡 API Endpoints

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user (password hashed with bcrypt) |
| GET | `/api/users` | Get all users (password excluded) |
| GET | `/api/users/:id` | Get user + their posts |

### Posts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts` | Create a post |
| GET | `/api/posts` | Get all posts (author populated) |
| GET | `/api/posts/:id` | Get post + author + all comments |
| GET | `/api/posts/tag/:tag` | Get posts by tag |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post + cascade delete comments |

### Comments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/posts/:postId/comments` | Add comment to a post |
| GET | `/api/posts/:postId/comments` | Get all comments for a post |
| DELETE | `/api/comments/:id` | Delete a comment |

### Sample — Register User
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Sample — Create Post
```json
{
  "title": "Getting Started with REST APIs",
  "content": "REST stands for Representational State Transfer...",
  "author": "<userId>",
  "tags": ["nodejs", "express", "mongodb"]
}
```

### Sample — Add Comment
```json
{
  "text": "Great article!",
  "user": "<userId>"
}
```
