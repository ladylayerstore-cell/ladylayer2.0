
# LadyLayer E-commerce Website

A modern, luxury lingerie e-commerce website built with React, TypeScript, and Supabase.

## Features

- 🛍️ **Product Catalog** - Browse bras, lingerie, panties, sleepwear, and sets
- 🔐 **User Authentication** - Sign up, login, and manage your account
- 🛒 **Shopping Cart** - Add items, manage quantities, and checkout
- 📱 **Responsive Design** - Beautiful UI that works on all devices
- 🎨 **Modern UI** - Dark theme with pink/purple gradients
- 📊 **Supabase Integration** - Real-time database and authentication

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Animations**: Motion (Framer Motion)
- **Routing**: React Router
- **Backend**: Supabase (Database & Auth)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ladylayer2.0
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up Supabase**
   - Create a project at [supabase.com](https://supabase.com)
   - Get your project URL and anon key from Settings → API
   - See `SUPABASE_SETUP.md` for detailed database setup instructions

4. **Configure environment variables**
   - Create a `.env` file in the root directory
   - Add your Supabase credentials:
     ```env
     VITE_SUPABASE_URL=your_supabase_project_url
     VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

5. **Set up the database**
   - Follow the instructions in `SUPABASE_SETUP.md`
   - Run the SQL scripts to create tables
   - (Optional) Add sample product data

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   - Navigate to `http://localhost:3000`

## Project Structure

```
ladylayer2.0/
├── src/
│   ├── components/      # React components
│   ├── contexts/        # React contexts (Auth)
│   ├── lib/            # Utilities (Supabase client)
│   ├── services/       # API services (products)
│   └── App.tsx         # Main app component
├── public/             # Static assets
├── SUPABASE_SETUP.md   # Database setup guide
└── .env.example        # Environment variables template
```

## Available Routes

- `/` - Homepage
- `/bras` - Bras category
- `/lingerie` - Lingerie category
- `/panties` - Panties category
- `/sleep-lounge` - Sleep & Lounge category
- `/sets` - Lingerie Sets
- `/product/:id` - Product detail page
- `/login` - Login page
- `/signup` - Sign up page
- `/account` - User dashboard
- `/contact` - Contact page
- `/faq` - FAQ page
- `/size-guide` - Size guide

## Supabase Setup

For detailed instructions on setting up your Supabase database, see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md).

Quick steps:
1. Create tables (products, orders, addresses, wishlist)
2. Set up Row Level Security (RLS) policies
3. Add sample data (optional)

## Environment Variables

Required environment variables (create `.env` file):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Building for Production

```bash
npm run build
```

The build artifacts will be in the `dist/` directory.

## License

This project is based on the LayLayer E-commerce Website Clone (Community) design from Figma.

## Support

For issues or questions, please open an issue on GitHub.
  