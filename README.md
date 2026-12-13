# ⚡ Snip URL — Instant Link Shortener & Analytics

A fast, full-stack URL shortener built with the MERN stack that transforms long, messy URLs into clean, shareable short links with real-time click tracking.

🔗 **Live Demo:** [https://snip-bdf8f3mna-devansh-2e83.vercel.app/](https://snip-bdf8f3mna-devansh-2e83.vercel.app/)  
⚙️ **Backend API:** `https://snip-url-i6c1.onrender.com`

## ✨ Features

- **Instant URL Shortening:** Convert long URLs into compact, shareable short links in seconds.
- **Live Click Analytics:** Automatically tracks and displays real-time click counts for every generated link.
- **One-Click Copy:** Copy shortened links directly to your clipboard with instant visual feedback.
- **Link Management:** View recent shortened links and delete unwanted URLs anytime.
- **Responsive UI:** Clean, modern interface styled with Tailwind CSS across desktop and mobile devices.

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB & Mongoose
- **Deployment & Monitoring:** Vercel, Render, Better Stack

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/url` | Create a new shortened URL |
| `GET` | `/api/url` | Retrieve all shortened URLs with click counts |
| `GET` | `/:shortCode` | Redirect to original URL & increment click count |
| `DELETE` | `/api/url/:id` | Delete a shortened URL by ID |

## 👨‍💻 Author

**Devansh Sharma** — [@ds1322](https://github.com/ds1322)
