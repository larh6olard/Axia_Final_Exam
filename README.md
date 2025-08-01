# 📁 File Upload API (Express + Multer + Cloudinary)

This is a Node.js REST API built with **Express**, **Multer**, and **Cloudinary** for handling various types of file uploads:

- ✅ Single file upload
- ✅ Multiple files under a single field
- ✅ Multiple fields with multiple files
- ✅ Files are uploaded to Cloudinary
- ✅ ES module syntax (`import/export`)

---

## 🔧 Tech Stack

- Node.js
- Express.js
- Multer (for handling file uploads)
- Cloudinary (for storing uploaded files)
- dotenv (for managing environment variables)
- ES Module (`"type": "module"` in `package.json`)

---

## 📂 Project Structure

project-root/
├── controllers/
│ └── uploadController.js
├── middleware/
│ └── uploadMiddleware.js
├── routes/
│ └── uploadRoutes.js
├──temp
├──.gitignore
├── .env
├── index.js
├── package.json
├── package-lock.json


**Form fields:**  
- `images[]`
- `documents[]`

**Response:** Object with keys `images`, `documents` containing uploaded URLs

---

## ⚙️ Setup Instructions

1. **Clone the repo**
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
