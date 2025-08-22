# Community Vote - Pitch Competition Platform

A modern web application for community pitch competitions where users can submit, browse, and vote on pitches. Built with React, TypeScript, Vite, and Supabase.

## 🚀 Features

- **Submit Pitches**: Users can submit pitch ideas with name, title, description, and video links
- **Browse Pitches**: View all submitted pitches in an organized gallery
- **Vote System**: One vote per session to prevent duplicate voting
- **Leaderboard**: Real-time ranking of pitches by vote count
- **Admin Panel**: Manage application settings and visibility
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Real-time Updates**: Live data synchronization with Supabase

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Linting**: ESLint

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/community-vote.git
   cd community-vote
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   **To get these values:**
   - Go to [Supabase](https://supabase.com/) and create a new project
   - Navigate to Settings → API
   - Copy the Project URL and anon/public key

4. **Set up the database**
   
   The project includes Supabase migrations. Run them in your Supabase dashboard:
   - Go to SQL Editor in your Supabase dashboard
   - Run the SQL from `supabase/migrations/20250816224717_dusty_mouse.sql`
   - Run the SQL from `supabase/migrations/20250819083148_purple_fire.sql`

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
community-vote/
├── src/
│   ├── components/          # React components
│   │   ├── AdminPanel.tsx   # Admin settings panel
│   │   ├── ErrorMessage.tsx # Error display component
│   │   ├── Leaderboard.tsx  # Pitch ranking display
│   │   ├── LoadingSpinner.tsx # Loading indicator
│   │   ├── PitchCard.tsx    # Individual pitch display
│   │   ├── PitchForm.tsx    # Pitch submission form
│   │   └── PitchGallery.tsx # Grid of all pitches
│   ├── hooks/               # Custom React hooks
│   │   ├── usePitches.ts    # Pitch data management
│   │   └── useSettings.ts   # App settings management
│   ├── lib/                 # External library configurations
│   │   └── supabase.ts      # Supabase client setup
│   ├── services/            # API service functions
│   │   ├── pitchService.ts  # Pitch CRUD operations
│   │   └── settingsService.ts # Settings management
│   ├── types/               # TypeScript type definitions
│   │   └── pitch.ts         # Pitch and form data types
│   ├── utils/               # Utility functions
│   │   └── storage.ts       # Session management
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── supabase/                # Database migrations
│   └── migrations/          # SQL migration files
├── public/                  # Static assets
└── package.json             # Dependencies and scripts
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🔧 Configuration

### Supabase Setup

1. **Create a new Supabase project** at [supabase.com](https://supabase.com)
2. **Enable Row Level Security (RLS)** on your tables
3. **Set up the required tables** using the provided migrations
4. **Configure environment variables** with your project credentials

### Database Schema

The application uses two main tables:
- `pitches`: Stores pitch information (id, name, title, description, video_link, vote_count)
- `pitch_votes`: Tracks individual votes (pitch_id, voter_session_id)
Plus an admin table
- `app_settings`: Config for the application, including toggling visibility

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Run tests and linting**
   ```bash
   npm run lint
   ```
5. **Commit your changes**
   ```bash
   git commit -m "feat: add your feature description"
   ```
6. **Push to your branch**
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Create a Pull Request**

### Code Style Guidelines

- Use TypeScript for all new code
- Follow the existing ESLint configuration
- Use functional components with hooks
- Write descriptive commit messages
- Add comments for complex logic
- Maintain responsive design principles

### Testing

- Test your changes in the browser
- Ensure the application works on different screen sizes
- Verify that all features (submit, browse, vote) work correctly

## 🐛 Troubleshooting

### Common Issues

1. **Environment variables not loading**
   - Ensure your `.env.local` file is in the root directory
   - Restart the development server after adding environment variables

2. **Database connection errors**
   - Verify your Supabase credentials are correct
   - Check that the database migrations have been run
   - Ensure your Supabase project is active

3. **Build errors**
   - Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
   - Check for TypeScript errors: `npm run lint`

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [React](https://reactjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Database powered by [Supabase](https://supabase.com/)
- Icons from [Lucide](https://lucide.dev/)

## 📞 Support

If you encounter any issues or have questions:
- Open an [Issue](https://github.com/yourusername/community-vote/issues)
- Check the [Discussions](https://github.com/yourusername/community-vote/discussions) section
- Review the existing documentation

---

**Happy coding! 🎉**
