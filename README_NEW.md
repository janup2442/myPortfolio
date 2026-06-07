# 🚀 Anup Jaiswal - Portfolio Website

A modern, responsive, and visually appealing portfolio website built with React, TypeScript, Tailwind CSS, and Vite.

## ✨ Features

- **Responsive Design**: Mobile-first approach, works flawlessly on all devices
- **Dark/Light Mode**: Smooth theme switching with local storage persistence
- **Smooth Animations**: Intersection Observer-based scroll animations
- **Professional Sections**:
  - Hero Section with Profile & Social Links
  - Educational Roadmap (GitHub-style timeline)
  - Professional Experience Timeline
  - Expandable Project Cards with Links
  - Category-based Skills with Visual Indicators
  - Auto-scrolling Certifications Carousel
- **Fluid UX**: No overlapping components, optimal spacing and layouts
- **Elegant Typography**: Poppins (headers) & Inter (body) fonts
- **Accessibility**: Keyboard navigation, ARIA labels, reduced-motion support

## 🛠️ Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 + CSS Modules
- **Animations**: CSS animations + Intersection Observer
- **Carousel**: Embla Carousel with Autoplay
- **Scroll Animation**: React Intersection Observer
- **Icons**: Lucide React
- **Code Quality**: ESLint + TypeScript

## 📦 Installation

1. **Navigate to project**
```bash
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```
The app will be available at `http://localhost:5173`

## 🚀 Deployment

### Netlify (Recommended)

The project includes a `netlify.toml` configuration for seamless Netlify deployment:

1. Push your code to GitHub/GitLab
2. Connect repository to Netlify
3. Netlify will auto-detect the build configuration
4. Deploy!

**Build Command**: `npm run build`  
**Publish Directory**: `dist`

### Other Platforms

- **Vercel**: Push to GitHub, connect to Vercel Dashboard
- **GitHub Pages**: `npm run build`, commit `dist` folder
- **Traditional Hosting**: Upload `dist` folder via FTP

## 📋 Available Scripts

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📂 Project Structure

```
src/
├── components/           # React components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Education.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Certifications.tsx
│   ├── Footer.tsx
│   └── *.module.css     # Scoped styles
├── hooks.ts            # Custom hooks (Theme provider)
├── types.ts            # TypeScript interfaces
├── portfolio.data.ts   # Mock data (edit here!)
├── App.tsx             # Main app component
├── main.tsx            # Entry point
└── index.css           # Global styles

public/                 # Static assets
```

## 🎨 Customization

### Edit Your Information

All portfolio content is in `src/portfolio.data.ts`. Simply update:

```typescript
export const portfolioConfig: PortfolioConfig = {
  name: "Your Name",
  designation: "Your Title",
  bio: "Your bio...",
  // ... more fields
};

export const educationData: EducationEntry[] = [
  // Add your education
];

export const experienceData: ExperienceEntry[] = [
  // Add your experience
];

// ... and so on
```

### Colors & Theme

Global styles are in `src/index.css`. To change colors:
- Primary: RGB `(59, 130, 246)` - Blue
- Secondary: RGB `(168, 85, 247)` - Purple  
- Accent: RGB `(34, 197, 94)` - Green
- Warning: RGB `(234, 179, 8)` - Yellow

### Fonts

Currently using:
- **Headers**: Poppins (Google Fonts)
- **Body**: Inter (Google Fonts)

Change in `src/index.css` @import statements.

## 🔧 Extending the Portfolio

### Adding a New Section

1. Create component in `src/components/NewSection.tsx`
2. Create styles in `src/components/NewSection.module.css`
3. Import in `src/App.tsx`
4. Add to main rendering

### Adding More Projects/Skills

Simply add entries to the respective arrays in `src/portfolio.data.ts`. Components automatically handle new items!

### Adding New Social Links

Update `portfolioConfig.socialLinks` in `src/portfolio.data.ts`:

```typescript
socialLinks: [
  {
    name: "Twitter",
    icon: "Twitter",  // Must exist in lucide-react
    url: "https://twitter.com/yourprofile",
  },
  // ...
]
```

## 🌐 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

All components are fully responsive with CSS media queries.

## ♿ Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Focus management
- Color contrast compliance
- Reduced motion support

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🤝 Contributing

This is your personal portfolio! Feel free to:
- Modify colors and themes
- Add/remove sections
- Update fonts and typography
- Customize animations

## 📄 License

This project is open source. Use it as your own portfolio!

## 🎯 Tips for Best Results

1. **Profile Photo**: Use a professional, high-quality image
2. **Descriptions**: Keep them concise and impactful
3. **Links**: Ensure all GitHub, LinkedIn, and deployed links are working
4. **SEO**: Update meta tags in `index.html`
5. **Performance**: Optimize images before adding
6. **Content**: Update regularly with new projects and achievements

---

**Built with ❤️ using modern web technologies**

Happy coding! 🚀
