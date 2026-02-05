<div align="center">

# 🌸 FemCare AI
### Premium Wellness Companion for Women

[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br />

<!-- <img src="./assets/demo.gif" alt="FemCare AI Demo" width="800" style="border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);" /> -->
<img src="./assets/Home.png" alt="FemCare AI Home Dashboard" width="100%" style="border-radius: 12px; border: 1px solid #eee;" />

<br />

**A caring, women-first FemTech experience.**  
*Cycle intelligence • Persona-driven insights • Calm, premium UI*

</div>

---

## ✨ Overview

FemCare AI is designed to be a soothing, intelligent companion. It abandons clinical coldness for a warm, "elder sister" tone. built with a **FastAPI** backend for robust logic and a **React** frontend for a seamless, luxurious user experience.

### Key Features
| Feature | Description |
| :--- | :--- |
| **🎨 Premium UI** | Calm cream backgrounds, lavender accents, and gentle motion effects. |
| **👩‍❤️‍👩 Personas** | Switch between **Asha** (steady), **Priya** (stress-sensitive), and **Riya** (irregular) to see adaptive insights. |
| **🧠 Cycle Math** | Real-time calculation of phases, ovulation windows, and prediction confidence. |
| **🌓 Visual Phases** | Semi-realistic illustrations that automatically shift with your cycle phase. |
| **🥗 Adaptive Care** | Phase-specific nutrition and wellness tips (movement, breathwork, rest). |
| **🤖 Demo Mode** | Hands-free walkthrough mode that auto-rotates personas every 4 seconds. |

---

## 🗺️ Project Structure

A high-level view of the application architecture:

```mermaid
graph TD
    subgraph Root
        A[femalecare/] --> B[app/ Backend]
        A --> C[frontend/ Frontend]
        A --> D[assets/ Media]
    end

    subgraph Backend
        B --> B1[main.py]
        B --> B2[demo_data.py]
        B --> B3[api/ routes.py]
    end

    subgraph Frontend
        C --> C1[src/ App.jsx]
        C1 --> C2[components/]
        C1 --> C3[data/]
        C1 --> C4[assets/ Illustrations]
        C1 --> C5[utils/ Logic]
    end
    
    style A fill:#f9f9f9,stroke:#333,stroke-width:2px
    style B fill:#e1f5fe,stroke:#0277bd
    style C fill:#fff3e0,stroke:#ef6c00
```

<details>
<summary>📂 <strong>Click to view detailed file tree</strong></summary>

```text
femalecare/
├── 📂 assets/              # (NEW) Images for README/Documentation
├── 📂 app/                 # FastAPI Backend
│   ├── main.py            # Entry point
│   ├── demo_data.py       # Mock data for personas
│   └── 📂 api/
│       └── routes.py      # API endpoints
├── 📂 frontend/            # React Frontend
│   ├── index.html
│   ├── vite.config.js
│   └── 📂 src/
│       ├── App.jsx        # Main component
│       ├── styles.css     # Global styles
│       ├── 📂 assets/     # App illustrations
│       ├── 📂 components/ # UI Components (Hero, Calendar, etc.)
│       ├── 📂 data/       # Static content (Nutrition, Tips)
│       └── 📂 utils/      # Helpers (Cycle math, Phase logic)
├── requirements.txt       # Python dependencies
└── README.md              # Documentation
```
</details>

---

## 🚀 Getting Started

Follow these steps to get the project running locally.

### 1️⃣ Backend Setup (FastAPI)

The backend powers the logic and API endpoints.

```bash
# Navigate to the project root
cd femalecare

# Install Python dependencies
pip install -r requirements.txt

# Start the server
uvicorn app.main:app --reload
```
> The API will run at `http://127.0.0.1:8000`.  
> API Docs available at `http://127.0.0.1:8000/docs`

### 2️⃣ Frontend Setup (Vite + React)

The frontend delivers the visual experience.

```bash
# Open a new terminal and navigate to frontend
cd femalecare/frontend

# Install Node dependencies
npm install

# Start the development server
npm run dev
```
> Open `http://localhost:5173` in your browser.

---

## 📸 Gallery & Animations

<!-- 
    👇 USER ACTION: 
    Place your screenshots/GIFs in the 'assets' folder 
    and link them here for a beautiful gallery.
-->

<div align="center">
  <img src="./assets/periodcycle.png" alt="Cycle Calendar" width="30%" style="border-radius: 8px;" />
  <img src="./assets/body_suggestions.png" alt="Body Suggestions" width="30%" style="border-radius: 8px;" />
  <img src="./assets/daily_moodtrack.png" alt="Daily Mood Tracker" width="30%" style="border-radius: 8px;" />
</div>

---

## 🤖 Intelligent Adaptation

FemCare isn't just a static calendar. It adapts to the user's health profile.

<div align="center">
  <table>
    <tr>
      <td align="center"><strong>✅ Healthy / Regular Flow</strong></td>
      <td align="center"><strong>⚠️ Irregular / Stress-Impacted</strong></td>
    </tr>
    <tr>
      <td width="50%">
        <img src="./assets/Normalhealth.png" width="100%" alt="Normal Health Persona">
      </td>
      <td width="50%">
        <img src="./assets/non_healthycycle.png" width="100%" alt="Irregular Cycle Persona">
      </td>
    </tr>
    <tr>
      <td><em>"Asha" receives standard maintenance tips. <br>The UI is calm and reassuring.</em></td>
      <td><em>"Priya" sees stress-management priority. <br>Predictions adjust for delays.</em></td>
    </tr>
  </table>
</div>

---

## 📅 Precision Period Tracking

<div align="center">
  <img src="./assets/period_track.png" alt="Period Tracking Interface" width="80%" style="border-radius: 12px; border: 1px solid #eee; margin-bottom: 20px;">
</div>

- **Confidence Score**: We don't just guess. We tell you how confident the AI is (High/Medium/Low) based on historical consistency.
- **Smart Adjustments**: Logging a mood or symptom instantly recalibrates the ovulation window.
- **Visual Log**: Easy-to-read headers show exactly which phase you are in at a glance.

---

## 🛣️ Roadmap

- [ ] 📱 **Mobile App (React Native)** - Sync with the web dashboard.
- [ ] 💬 **AI Chatbot** - Conversational wellness assistant using LLMs.
- [ ] ⌚ **Wearable Integration** - Sync heart rate and sleep data.
- [ ] 🔐 **End-to-End Encryption** - For absolute privacy of health data.

---

## 🤝 Connect

Refining FemTech with code and care.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?style=for-the-badge&logo=linkedin)](https://linkedin.com/) 
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github)](https://github.com/) 
[![Email](https://img.shields.io/badge/Email-Contact_Me-red?style=for-the-badge&logo=gmail)](mailto:example@email.com)

---

## 🎨 Design System

- **Colors**: 
  - `Cream #FBF9F7` (Base)
  - `Lavender #c6b7e2` (Accent)
  - `Mint #b8e0d2` (Wellness)
  - `Peach #f6c1a1` (Warmth)
- **Typography**: *Playfair Display* (Headers) + *DM Sans* (Body)
- **Feel**: Soft shadows, rounded corners (16-24px), breathable spacing.

---

## ✅ Verification Checklist

- [ ] **Backend**: `/api/health` returns `{ "status": "ok" }`.
- [ ] **Frontend**: Loads at `http://localhost:5173` without errors.
- [ ] **Personas**: Switching personas updates the UI instantly.
- [ ] **Demo Mode**: Toggling "Demo Walkthrough" automates the experience.

---

<div align="center">
    <sub>Built with 💜 for Women's Wellness</sub>
</div>
