# Anubhav Dwivedi - Portfolio

A modern, minimal personal portfolio website built with Next.js 14, Tailwind CSS, and Framer Motion. Optimized for performance and Vercel deployment.

![Portfolio Preview](https://via.placeholder.com/1200x630/667eea/ffffff?text=Anubhav+Dwivedi+Portfolio)

## ✨ Features

- 🚀 **Next.js 14** with App Router for optimal performance
- 🎨 **Tailwind CSS** for modern, responsive styling
- 🌙 **Dark Mode** with glassmorphism effects
- ⚡ **Framer Motion** for smooth animations
- 📱 **Mobile-First** responsive design
- 🔍 **SEO Optimized** with meta tags and Open Graph
- ♿ **Accessible** with semantic HTML and ARIA labels
- 📊 **Performance Optimized** with image and font optimization
- 🚀 **Vercel Ready** with automatic deployment configuration

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Inter Font
- **Deployment**: Vercel

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Home page
├── components/
│   ├── Navbar.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About section
│   ├── Projects.tsx         # Projects showcase
│   ├── Experience.tsx       # Experience timeline
│   ├── Contact.tsx          # Contact form
│   └── Footer.tsx           # Footer component
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── next.config.js          # Next.js configuration
├── vercel.json             # Vercel deployment config
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/anubhav/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Customization

### Personal Information

Update your personal details in the following components:

- **Hero Section** (`components/Hero.tsx`): Name, role, intro text
- **About Section** (`components/About.tsx`): Bio, skills, stats
- **Projects** (`components/Projects.tsx`): Project details and links
- **Experience** (`components/Experience.tsx`): Work history
- **Contact** (`components/Contact.tsx`): Contact information

### Styling

- **Colors**: Modify `tailwind.config.ts` for custom color schemes
- **Fonts**: Update font preferences in `app/layout.tsx`
- **Animations**: Adjust motion properties in component files

### SEO

Update metadata in `app/layout.tsx`:
- Title and description
- Open Graph tags
- Twitter Card settings
- Verification codes

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository to Vercel
   - Vercel will automatically detect Next.js and deploy

3. **Environment Variables** (Optional)
   - `NEXT_PUBLIC_SITE_URL`: Your production URL

### Manual Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Export static files** (if needed)
   ```bash
   npm run export
   ```

3. **Deploy to your preferred hosting platform**

## 📊 Performance

This portfolio is optimized for:

- **Core Web Vitals**: LCP < 2.5s, FID < 100ms, CLS < 0.1
- **Mobile Performance**: 95+ Lighthouse score
- **SEO**: 100% Lighthouse SEO score
- **Accessibility**: WCAG 2.1 AA compliant

## 🔧 Configuration

### Next.js Configuration

Key optimizations in `next.config.js`:
- Image optimization with WebP/AVIF support
- Package import optimization
- Console log removal in production

### Tailwind Configuration

Features in `tailwind.config.ts`:
- Custom color scheme with CSS variables
- Extended animations and keyframes
- Custom utilities (glass, gradient-text)
- Responsive breakpoints

### Vercel Configuration

Optimizations in `vercel.json`:
- Security headers
- Asset caching
- URL redirects
- Regional deployment

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide React](https://lucide.dev/) - Icon library
- [Vercel](https://vercel.com/) - Hosting platform

## 📞 Contact

- **Email**: anubhav@example.com
- **Portfolio**: [anubhav.cloud](https://anubhav.cloud)
- **GitHub**: [github.com/anubhav](https://github.com/anubhav)
- **LinkedIn**: [linkedin.com/in/anubhav](https://linkedin.com/in/anubhav)

---

Made with ❤️ by [Anubhav Dwivedi](https://anubhav.cloud)
