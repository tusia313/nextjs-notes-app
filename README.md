# 📝 Next.js Notes App

A clean, retro-styled notes application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **PocketBase**. Built as part of a Next.js / TypeScript learning journey based on **ui.dev** course concepts and developed by me ✨

---

## 📸 Preview

### Notes List & Create Form
![Notes List Preview](./public/preview.png)

### Single Note View (`/notes/[id]`)
![Single Note Preview](./public/preview-detail.png)

## 🛠️ Tech Stack
- **Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS
- **Backend & Database:** PocketBase (SQLite + REST API)

## ✅ Features
- [x] 🎨 Retro grid-paper UI layout & navigation (`Home`, `Notes`)
- [x] 🗄️ PocketBase database setup (`notes` collection)
- [x] ⚡ Fetching and displaying notes with Server Components (`/notes`)
- [x] 🔗 Dynamic note details route (`/notes/[id]`)
- [x] ✍️ Creating notes with a Client Component (`CreateNotes.tsx`), controlled inputs, and `POST` requests to PocketBase
- [ ] 🛡️ Form validation & error/loading states polish
- [ ] ✏️ Editing and deleting notes
