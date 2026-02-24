# Sparkle Portfolio

A modern, fully-responsive portfolio website built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Features

### ✨ Dark Mode Support
- Light and dark theme toggle
- System preference detection
- Smooth transitions between themes
- Persistent theme selection using localStorage

### 📱 Single-Page Architecture
- Single-page website with anchor-based navigation
- Smooth scrolling behavior
- All sections on one page for better UX
- Sections: Hero, About, Projects, Skills, Contact

### 🎨 Responsive Design
- Mobile-first approach
- Fully responsive from mobile to desktop
- Responsive navigation with hamburger menu
- Optimized layouts for all screen sizes

### 📦 Components
- **Navbar**: Sticky navigation with brand, links, and dark mode toggle
- **Hero**: Full-height landing section with CTA buttons
- **About**: About section with statistics
- **Projects**: Featured projects showcase with links
- **Skills**: Skills grid with proficiency levels
- **Contact**: Contact form and information section
- **Footer**: Footer with links and social icons

### 🎯 Modern Tech Stack
- Next.js 14.0
- React 18.2
- TypeScript 5.3
- Tailwind CSS 3.4
- PostCSS 8.4

## 📁 Project Structure

```
├── app/
│   ├── components/
│   │   ├── Navbar.tsx           # Navigation with theme toggle
│   │   ├── Hero.tsx             # Landing section
│   │   ├── About.tsx            # About section
│   │   ├── Projects.tsx         # Projects showcase
│   │   ├── Skills.tsx           # Skills grid
│   │   ├── Contact.tsx          # Contact form
│   │   ├── Footer.tsx           # Footer section
│   │   └── RootLayoutClient.tsx # Client-side layout
│   ├── lib/
│   │   ├── theme-provider.tsx   # Dark mode context
│   │   ├── projects.ts          # Projects data
│   │   └── skills.ts            # Skills data
│   ├── styles/
│   │   └── globals.css          # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── public/                      # Static assets
├── package.json
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── next.config.js               # Next.js configuration
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/sparkle-portfolio.git
   cd sparkle-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Start production server**
   ```bash
   npm start
   ```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Update Content

**Projects** (`app/lib/projects.ts`):
```typescript
export const projects: Project[] = [
  {
    id: '1',
    title: 'Your Project',
    description: 'Project description',
    image: '/projects/image.jpg',
    tags: ['React', 'Next.js'],
    link: 'https://project-link.com',
    github: 'https://github.com/your-repo',
  },
  // ... more projects
]
```

**Skills** (`app/lib/skills.ts`):
```typescript
export const skills: Skill[] = [
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  // ... more skills
]
```

### Customize Colors

Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#0f172a',      // Main color
  secondary: '#64748b',    // Secondary color
  accent: '#3b82f6',       // Accent color
}
```

### Update Personal Information

- **Navbar**: Edit brand name in `app/components/Navbar.tsx`
- **Hero**: Update intro text in `app/components/Hero.tsx`
- **About**: Modify bio in `app/components/About.tsx`
- **Contact**: Update contact info in `app/components/Contact.tsx`
- **Footer**: Edit footer content in `app/components/Footer.tsx`

## 🌐 Dark Mode

The portfolio automatically detects system preference for dark/light mode and allows users to toggle between themes. The preference is saved in localStorage.

**Classes used for dark mode:**
- `dark:` prefix for dark mode styles
- Example: `bg-white dark:bg-slate-900`

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

### Deploy to Other Platforms

- **Netlify**: Connect your Git repository
- **AWS Amplify**: Follow AWS deployment guide
- **Self-hosted**: Use `npm run build` and `npm start`

## 🔧 Environment Variables

Create a `.env.local` file for environment variables (if needed):
```env
NEXT_PUBLIC_SITE_URL=https://your-portfolio.com
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to fork the repository and submit pull requests.

## 📧 Contact

For questions or suggestions, feel free to reach out through the contact form or via email.

---

Built with ❤️ using Next.js and Tailwind CSS
