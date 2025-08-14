# GitHub Repository Setup Guide

## Steps to Create and Push to GitHub Repository

### 1. Create a New Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in to your account
2. Click the "+" icon in the top right corner and select "New repository"
3. Repository name: `sales-dashboard`
4. Description: `A modern sales dashboard built with Next.js 15, TypeScript, and Tailwind CSS using atomic design principles`
5. Make it **Public** (or Private if you prefer)
6. **DO NOT** initialize with README, .gitignore, or license (since we already have these)
7. Click "Create repository"

### 2. Connect Your Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands in your terminal:

```bash
# Add the remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/sales-dashboard.git

# Set the main branch (if needed)
git branch -M main

# Push your code to GitHub
git push -u origin main
```

### 3. Verify the Push

1. Go to your GitHub repository URL
2. You should see all your files including:
   - README.md
   - package.json
   - src/ folder with all components
   - All other project files

### 4. Optional: Enable GitHub Pages or Deploy to Vercel

#### GitHub Pages (Static Export)
```bash
# Add this to your package.json scripts
"export": "next build && next export"

# Then run
npm run export
```

#### Vercel (Recommended)
1. Go to [Vercel.com](https://vercel.com)
2. Connect your GitHub account
3. Import your `sales-dashboard` repository
4. Deploy automatically

## Repository Structure

Your GitHub repository should contain:

```
sales-dashboard/
├── README.md                 # Comprehensive project documentation
├── package.json             # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── next.config.ts          # Next.js configuration
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── dashboard/      # Dashboard page
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page (redirects to dashboard)
│   ├── components/         # Atomic Design Components
│   │   ├── atoms/         # Basic building blocks
│   │   ├── molecules/     # Simple combinations
│   │   ├── organisms/     # Complex components
│   │   └── templates/     # Page layouts
│   ├── data/              # Mock data
│   └── types/             # TypeScript types
└── public/                # Static assets
```

## Features Implemented

✅ **Next.js 15** with TypeScript and Tailwind CSS
✅ **Atomic Design Principles** - Organized component structure
✅ **Interactive Charts** - Bar, Line, and Pie charts using Recharts
✅ **Sales Data** - Mock data for 2022, 2023, and 2024
✅ **Custom Filtering** - Sales threshold filtering
✅ **Responsive Design** - Mobile-first approach
✅ **Year Selection** - Switch between different years
✅ **Chart Type Selection** - Multiple chart types
✅ **Comprehensive README** - Detailed documentation

## Next Steps After GitHub Setup

1. **Test the Application**: Run `npm run dev` and visit http://localhost:3000
2. **Deploy**: Connect to Vercel or your preferred hosting platform
3. **Enhancements**: Consider adding:
   - Real API integration
   - More chart types
   - Data export functionality
   - User authentication
   - Real-time data updates

## Troubleshooting

If you encounter any issues:

1. **Port already in use**: Change the port in package.json scripts
2. **TypeScript errors**: Run `npm run build` to check for issues
3. **Git issues**: Make sure you're in the correct directory
4. **Dependencies**: Run `npm install` if packages are missing
