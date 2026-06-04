# RetainIQ — Customer Engagement Platform

RetainIQ is a full-stack AI-native Customer Engagement Platform SaaS dashboard designed for retail brands to manage campaigns, loyalty programs, and AI-powered personalized messaging.

## Key Features
- **Overview Dashboard**: High-level visual telemetry of campaigns using interactive charts (Revenue Trends, Channel Mix, Reached Customers) built with Recharts.
- **Campaigns Center**: Manage, track, and filter retail campaigns with comprehensive telemetry (Sent, Opened, Converted, Revenue, Progress Bars) and an interactive Campaign Creation interface.
- **Loyalty Program**: Tier-based customer management table displaying point scales (Bronze, Silver, Gold, Platinum) with custom initials avatars and progression trackers.
- **AI Message Agent**: A core AI-powered tool leveraging the Anthropic Claude API to generate hyper-personalized, contextualized marketing copy across channels (WhatsApp, Email, SMS, Push) with character counters and single-click copy-to-clipboard functionality.

## Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Pure CSS (no Tailwind, using CSS Variables)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Typography**: Syne (Headings) & DM Sans (Body)
- **AI Service**: Anthropic Claude API (`claude-sonnet-4-20250514`)

---

## Setup Instructions

1. **Clone & Navigate**:
   ```bash
   cd d:/xenon
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and add your Anthropic API Key:
   ```env
   VITE_ANTHROPIC_API_KEY=your-actual-api-key-here
   ```
   *(Note: If no key is configured, the platform will automatically fall back to an interactive client-side AI mock generator so you can test all features without interruption.)*

4. **Run Dev Server**:
   ```bash
   npm run dev
   ```

---

## Deploy Instructions

### GitHub Pages (Recommended)
This repository is configured to support static deployment in subfolders (via `base: "./"` in `vite.config.js`).
1. Build the project:
   ```bash
   npm run build
   ```
2. Upload the contents of the generated `dist/` directory to your GitHub repository's hosting branch or configure a GitHub Action to deploy from `main`.

### Vercel / Netlify / Cloudflare Pages
1. Connect your repository to Vercel/Netlify.
2. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add the environment variable `VITE_ANTHROPIC_API_KEY` under Settings -> Environment Variables.
4. Deploy!

---

*Note: Built as part of Xeno SDE Internship application.*
