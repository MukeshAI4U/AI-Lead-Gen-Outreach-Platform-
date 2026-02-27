# Techieon Agent App

AI-Powered Lead Generation & Outreach Agent.

## Tech Stack

-   **Framework:** Next.js (App Router)
-   **Styling:** Tailwind CSS + Shadcn/UI
-   **Database:** Supabase (PostgreSQL)
-   **Auth:** Supabase Auth (Magic Link)
-   **AI Agent:** OpenAI / Serper.dev (Google Search)

## Getting Started

1.  **Clone & Install:**
    ```bash
    git clone <repo-url>
    cd techieon-agent-app
    npm install
    ```

2.  **Environment Variables:**
    Create a `.env.local` file with the following:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
    SERPER_API_KEY=your_serper_key
    ```

3.  **Run Locally:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000).

## Deployment

Deploy to **Vercel**:
1.  Push code to GitHub.
2.  Import project in Vercel.
3.  Add Environment Variables in Vercel settings.
4.  Deploy!
