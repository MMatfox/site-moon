# Hue Craft VR 🏮✨

Welcome to **Hue Craft VR** – an immersive web application designed to showcase the traditional craft villages of Hué (Vietnam) through simulated Virtual Reality, interactive mini-games, knowledge challenges, and local tourism rewards.

## 🎨 Conception and Design

- **Core Theme**: A harmonious marriage between Hué's traditional cultural heritage (Imperial motifs, Perfume River, Trường Tiền Bridge, conical hats) and modern web technology.
- **Palette**:
  - 💜 **Violet de Hué** (`#6F42C1`) - Royalty, culture, and deep heritage
  - 💛 **Imperial Yellow** (`#F4C542`) - Elegance, brightness, and imperial history
  - 🥚 **Ivory White** (`#F8F5F0`) - Clean, natural backgrounds and motifs
  - 💎 **Light Turquoise** (`#4DB6AC`) - Fresh, accessible accents, river and nature
- **Accessibility**: Support for high contrast styling, screen reader compatibility, scalable text, text-to-speech descriptions, and sign language interpreter integration (simulated video guide).

---

## 🛠️ Technology Stack

- **Frontend**: React + Vite (Vanilla JS)
- **Styling**: Pure, premium Vanilla CSS (no Tailwind for maximum flexibility and clean imperial animations)
- **Database / Backend**: Supabase
- **Icons**: Lucide React
- **Hosting / Deploy**: Vercel

---

## 🚀 Setup & Installation

### 1. Database Configuration
1. Create a free project on [Supabase](https://supabase.com/).
2. Navigate to the **SQL Editor** in your Supabase dashboard.
3. Paste the contents of [supabase_schema.sql](file:///c:/Users/mathi/Documents/MonAPP/site-moon/supabase_schema.sql) and run the query. This will set up your tables, row-level security (RLS) policies, and auth-linking triggers.

### 2. Environment Setup
1. Copy `.env.example` to a new file named `.env`:
   ```bash
   cp .env.example .env
   ```
2. Retrieve your `Project API keys` from Supabase (Settings -> API).
3. Populate `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your `.env` file.
*Note: If these fields are left blank, the site will automatically fall back to **Offline/Demo Mode** using LocalStorage, allowing you to test all interactive games, VR, and reward claims instantly.*

### 3. Local Development
1. Install project dependencies:
   ```bash
   npm install
   ```
2. Start the local development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

---

## 🔒 Security & Compliance (RGPD & Decree 53/2022/ND-CP)

- **Consent Controls**: Built-in cookie/data collection consent banner that records the timestamp of user approval.
- **Data Subject Rights**: Direct access in the settings card to download user data as a JSON file or completely erase your account/profile from the database (Right to Be Forgotten).
- **Data Minimization**: No non-essential cookies or personal details are gathered without active login or explicit authorization.
- **Secure API**: All direct database actions utilize Supabase RLS (Row Level Security) allowing users to modify only their own content.

---

## 📁 Project Structure

- `supabase_schema.sql` - SQL script to configure Supabase tables & triggers
- `src/supabaseClient.js` - Supabase connection module with offline fallbacks
- `src/index.css` - Custom design system, custom typography, animations, dark mode, high contrast rules
- `src/components/` - Interactive components (Navbar, AI Guide avatar, 360° VR Viewer)
- `src/pages/` - Views for Home, Craft Villages, Mini-games, Quizzes, Rewards, Community, and About
