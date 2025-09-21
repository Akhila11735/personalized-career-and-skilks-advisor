# Personalized Career & Skills Advisor

[Live Demo](https://personalized-career-and-skilks-advi.vercel.app/)

An AI‑powered web app that provides personalized career guidance, skill recommendations, and study advice, using Google’s Gemini API.

---

## 🚀 Features

- Interactive smart form to collect user **interests, current skills, and career/study goals**  
- Multiple modes: **Career**, **Studies**, **Motivation**, **Money**  
- AI‑driven, dynamic recommendations based on user profile  
- Clean & responsive UI built with error handling and a focus on usability

---

## 🛠 Tech Stack

- **Frontend:** React + TypeScript + Vite  
- **Styling:** TailwindCSS  
- **API:** Gemini API for AI‑powered recommendations

---

## 📦 Project Structure

```
/components       — Reusable UI parts (forms, cards, etc.)  
/services         — Logic for communicating with the Gemini API or other backend tasks  
/types.ts         — TypeScript types/interfaces  
App.tsx           — Main application component  
index.tsx         — Entry point for React render  
vite.config.ts    — Vite configuration  
package.json      — Project metadata & dependencies  
```

---

## 🔧 Setup & Development

1. Clone the repo  
   ```bash
   git clone https://github.com/Akhila11735/personalized-career-and-skilks-advisor.git
   cd personalized-career-and-skilks-advisor
   ```

2. Install dependencies  
   ```bash
   npm install
   ```

3. Create a `.env.local` in the root, and add:  
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. Start dev server  
   ```bash
   npm run dev
   ```

5. Visit `http://localhost:3000` (or whichever port is shown) to view locally.

---

## 🌐 Deployment

This app is deployed on **Vercel**. Any pushes to `main` will automatically trigger a deployment.  
Live version: **[https://personalized-career-and-skilks-advi.vercel.app/](https://personalized-career-and-skilks-advi.vercel.app/)**

---

## 🤝 Future Improvements

- Add authentication so users can save profiles & track progress  
- Expand modes or features (e.g. mentorship matching, peer feedback)  
- Improve recommendations with more data / feedback loop  
- Polish UI/UX (animations, mobile responsiveness)

---