# Smart Bookmark App 🚀

A futuristic, anti-gravity inspired bookmark manager built with **Next.js**, **Supabase**, and **Tailwind CSS**.

## ✨ Features

- **Anti-Gravity UI**: Uses glassmorphism, neon glows, floating animations as inputs/cards, and a parallax star field background.
- **Authentication**: Secure Google OAuth login via Supabase.
- **Private Bookmarks**: Row Level Security (RLS) ensures users only see their own data.
- **Real-Time Updates**: Bookmarks sync instantly across tabs and devices using Supabase Realtime.
- **Responsive**: Fully responsive grid layout for mobile and desktop.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Framer Motion
- **Backend**: Supabase (Auth, Postgres, Realtime)
- **Icons**: Lucide React

## 🚀 Getting Started

### 1. Prerequisites

- Node.js 18+ installed.
- A [Supabase](https://supabase.com) account.

### 2. Setup Supabase

1.  Create a new Supabase project.
2.  Go to **Authentication > Providers** and enable **Google**.
3.  Go to **SQL Editor** and run the following script to set up the database:

    ```sql
    -- Create the bookmarks table
    create table bookmarks (
      id uuid default gen_random_uuid() primary key,
      user_id uuid references auth.users not null,
      title text not null,
      url text not null,
      created_at timestamp with time zone default timezone('utc'::text, now()) not null
    );

    -- Enable Row Level Security (RLS)
    alter table bookmarks enable row level security;

    -- Policy: Users can view their own bookmarks
    create policy "Users can view their own bookmarks"
    on bookmarks for select
    using ( auth.uid() = user_id );

    -- Policy: Users can insert their own bookmarks
    create policy "Users can insert their own bookmarks"
    on bookmarks for insert
    with check ( auth.uid() = user_id );

    -- Policy: Users can delete their own bookmarks
    create policy "Users can delete their own bookmarks"
    on bookmarks for delete
    using ( auth.uid() = user_id );

    -- Enable Realtime for the bookmarks table
    alter publication supabase_realtime add table bookmarks;
    ```

### 3. Configure Environment Variables

1.  Rename `.env.local.example` to `.env.local`.
2.  Add your Supabase keys from **Project Settings > API**:

    ```bash
    NEXT_PUBLIC_SUPABASE_URL=your_project_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
    ```

### 4. Run Locally

```bash
npm run dev
# Open http://localhost:3000
```

## 📦 Deployment

This project is optimized for deployment on **Vercel**.

1.  Push your code to a GitHub repository.
2.  Import the project in Vercel.
3.  Add the `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to Vercel's Environment Variables.
4.  Deploy! 🚀

## 🎨 Design System

- **GlassCard**: `backdrop-blur-xl` with semi-transparent backgrounds.
- **NeonButton**: Custom button with glow effects on hover.
- **FloatingInput**: Input fields that float above the card surface with animated labels.
- **StarField**: Interactive canvas background.
