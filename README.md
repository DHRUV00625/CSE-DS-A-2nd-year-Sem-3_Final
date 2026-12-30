# CSE-DS-A 2nd Year — Sem 3 (FSD Final)

Full Stack Development (FSD) coursework, lab experiments, midterm assessments, classwork, and final project for 2nd Year CSE-DS (Section A), Semester 3.

## Repository Structure

| Folder | Description |
| :--- | :--- |
| `Experiments/` | Lab Experiments 1–10 (Node.js, `fs`, HTTP server, GraphQL, Express, MongoDB, REST API, GitHub) |
| `class work/` | Classroom exercises and assignments (HTML/CSS/JS, DOM events, Node.js, Express) |
| `midterm-1-CSE-DS-A-2500321540058/` | Midterm 1 practical submission (`server.js`, `books.json`, API test outputs) |
| `midterm-2-CSE-DS-A-2500321540058/` | Midterm 2 practical submission (MongoDB & Express CRUD experiments) |
| `EasyFind/` | Semester 3 Full Stack Project (Campus Lost & Found Portal) |
| `Project review ppt/` | Project review presentations (`EasyFind_FSD_Review1.pptx`, `EasyFind_FSD_Review2.pptx`) |
| `Certificate/` | MongoDB certification (`UnStop mongoDB_Dhruv_Cert.pdf`) |

---

## Project: EasyFind

**EasyFind** is a lost and found campus portal built for ABES Engineering College students to report, search, and recover lost or found items on campus.

- **Repository:** [DHRUV00625/EasyFind](https://github.com/DHRUV00625/EasyFind)
- **Live Demo:** [easy-find-two.vercel.app](https://easy-find-two.vercel.app)

### Key Features
- **Google Sign-In:** Campus authentication using Firebase Auth (`signInWithPopup`).
- **Report Lost & Found Items:** Submit items with category, campus location, date, photo upload via Cloudinary, and an optional Leaflet map pin.
- **Real-Time Feed & Filtering:** Browse active posts newest-first with filters for type, category, location, and keyword search.
- **Smart Matches:** Matches open lost and found posts by category, location, title keywords, and map proximity.
- **Private Messaging & Post Management:** Message item posters privately in-app and mark posts as returned or delete them from **My Posts**.

### Tech Stack
- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router, Motion
- **Backend / Services:** Firebase (Authentication & Cloud Firestore), Cloudinary (image uploads)
- **Maps:** Leaflet & `react-leaflet` (OpenStreetMap)
