# Isano Radio - Frontend

A modern, SEO-optimized website for Isano Radio built with Next.js, TypeScript, and Tailwind CSS.

## 🎵 About

Isano Radio is a community-focused radio station website that showcases music, news, and local content. The website features a live radio player, team profiles, advertising opportunities, and comprehensive contact information.

## ✨ Features

- **SEO Optimized**: Complete meta tags, structured data, and performance optimizations
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Live Radio Player**: Integrated audio streaming capabilities
- **Team Management**: Dynamic team member profiles with individual pages
- **Advertising Platform**: Comprehensive advertising packages and contact forms
- **Contact System**: Multi-department contact forms with validation
- **PWA Ready**: Progressive Web App features for mobile users
- **Performance**: Optimized images, lazy loading, and bundle splitting

## 🚀 Tech Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Package Manager**: pnpm

## 🎨 Design System

### Colors
- **Primary Blue**: `#2A89C7` (Isano Blue)
- **Secondary Gold**: `#F4BB3D` (Isano Gold)
- **Dark Blue**: `#1e6b9a`
- **Light Blue**: `#4a9fd4`
- **Dark Gold**: `#e6a92e`
- **Light Gold**: `#f6c55a`

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800, 900

## 📁 Project Structure

```
frontend/
├── public/
│   ├── icons/           # Favicons and app icons
│   ├── images/          # Static images
│   ├── manifest.json    # PWA manifest
│   ├── robots.txt       # SEO robots file
│   └── sitemap.xml      # SEO sitemap
├── src/
│   ├── components/      # Reusable components
│   │   ├── SEO.tsx      # SEO meta tags component
│   │   ├── StructuredData.tsx # Schema.org structured data
│   │   ├── Layout.tsx   # Main layout wrapper
│   │   ├── Header.tsx   # Navigation and live player
│   │   └── Footer.tsx   # Footer with links
│   ├── pages/           # Next.js pages
│   │   ├── _app.tsx     # App wrapper with SEO
│   │   ├── index.tsx    # Home page
│   │   ├── team.tsx     # Team page
│   │   ├── contact.tsx  # Contact page
│   │   └── advertise.tsx # Advertising page
│   └── styles/
│       └── globals.css  # Global styles and Tailwind
├── tailwind.config.js   # Tailwind configuration
├── next.config.js       # Next.js configuration
└── package.json         # Dependencies
```

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd isano-radio/frontend
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
```bash
pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages

### Home (`/`)
- Hero section with live radio player
- Feature highlights
- Statistics and testimonials
- Call-to-action sections

### Team (`/team`)
- Team member profiles
- Individual member pages (`/team/[slug]`)
- Contact information and social links
- Join our team section

### Contact (`/contact`)
- Contact form with validation
- Department-specific contacts
- FAQ section
- Location information

### Advertise (`/advertise`)
- Advertising packages and pricing
- Benefits of radio advertising
- Contact form for quotes
- Client testimonials

## 🔧 Configuration

### SEO Settings
- Update `src/components/SEO.tsx` for global SEO defaults
- Modify `src/pages/_app.tsx` for page-specific SEO
- Edit `public/sitemap.xml` for site structure
- Update `public/manifest.json` for PWA settings

### Tailwind Configuration
- Colors and theme in `tailwind.config.js`
- Custom components in `src/styles/globals.css`

### Next.js Configuration
- Image optimization in `next.config.js`
- Redirects and headers for SEO
- Performance optimizations

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables if needed
3. Deploy automatically on push

### Other Platforms
1. Build the project: `pnpm build`
2. Start production server: `pnpm start`
3. Deploy the `.next` folder to your hosting platform

## 📊 SEO Features

### Meta Tags
- Complete Open Graph tags for social sharing
- Twitter Card optimization
- PWA meta tags for mobile experience
- Canonical URLs and robots directives

### Structured Data
- Organization schema for radio station
- Person schema for team members
- Contact page schema
- Event and FAQ schemas

### Performance
- Image optimization with Next.js
- Lazy loading for components
- Bundle splitting and tree shaking
- Compression and caching headers

## 🎵 Radio Integration

The live radio player in the header can be integrated with:
- Icecast streaming servers
- Shoutcast servers
- Custom audio streaming solutions
- Third-party streaming services

## 📞 Contact Information

For questions about the website or radio station:
- **Email**: info@isanoradiofm.com
- **Phone**: (+250) 784 811 494
- **Address**: 123 Radio Street, Your City, ST 12345

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 Changelog

### v1.0.0 (2025-01-06)
- Initial release
- Complete SEO implementation
- Responsive design
- Live radio player integration
- Team and advertising pages
- Contact forms with validation
