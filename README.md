# VINBID 2.0 - Modern Car Auction Platform

A complete refactoring of the VINBID car auction platform using modern web technologies.

## 🚀 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Package Manager**: pnpm
- **Bundler**: Turbopack (Next.js built-in)
- **Linting**: ESLint with Next.js config

## ✨ Features

- **Modern Architecture**: Built with Next.js App Router for optimal performance
- **Type Safety**: Full TypeScript implementation
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Fast Development**: Turbopack for lightning-fast HMR
- **SEO Optimized**: Server-side rendering and metadata API
- **Component-Based**: Modular React components for maintainability

## 📦 Project Structure

```
VINBID2.0/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles with Tailwind
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Hero.tsx           # Hero banner
│   ├── SearchSection.tsx  # Search filters
│   ├── ProductsSection.tsx # Auction listings
│   ├── ProductCard.tsx    # Individual product card
│   └── Footer.tsx         # Site footer
├── public/               # Static assets
│   ├── images/          # Images
│   └── favicons/        # Favicon files
├── old_static_site/     # Backup of original HTML site
└── package.json         # Dependencies and scripts
```

## 🛠️ Development

### Prerequisites

- Node.js 18.18.0 or higher
- pnpm (installed automatically with Node.js 22+)

### Installation

```bash
# Install dependencies
pnpm install
```

### Running the Development Server

```bash
# Start development server with Turbopack
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
# Create optimized production build
pnpm build

# Start production server
pnpm start
```

### Linting

```bash
# Run ESLint
pnpm lint
```

### Type Checking

```bash
# Run TypeScript compiler check
pnpm type-check
```

## 🎨 Styling

The project uses Tailwind CSS v4 with custom theme configuration:

- **Primary Color**: `#334150` (dark teal)
- **Custom Classes**: `.btn-primary`, `.container-custom`
- **Responsive Breakpoints**: 768px, 992px

Custom styles are defined in `app/globals.css` using the new Tailwind v4 `@theme` directive.

## 📱 Components

### Header
- Responsive navigation
- Search functionality
- Multi-language support (EN, PL, RU, UA)
- Authentication buttons

### Hero
- Eye-catching banner
- Call-to-action buttons
- Responsive design

### SearchSection
- Advanced filtering options
- Make, model, year, price filters
- Quick filter buttons

### ProductsSection
- Grid layout for auction listings
- Tab navigation (Featured, Ending Soon, New)
- Real-time countdown timers

### ProductCard
- Vehicle information display
- Current bid and estimated value
- Status badges
- Time remaining indicator

### Footer
- Company information
- Quick links
- Support links
- Contact information
- Social media links

## 🔄 Migration Notes

This project is a complete refactoring from a static HTML website to a modern Next.js application:

### Original Site
- Static HTML files
- Bootstrap CSS
- jQuery dependencies
- No build process

### New Implementation
- Next.js App Router
- Tailwind CSS v4
- React 19 components
- TypeScript for type safety
- Modern build tooling

### Preserved Elements
- All page layouts and designs
- Complete styling and branding
- SEO metadata structure
- Multi-language support
- All images and assets

## 🌐 Multi-Language Support

The site supports multiple languages:
- English (EN) - Default
- Polish (PL)
- Russian (RU)
- Ukrainian (UA)

Language routing is configured in the Next.js App Router structure.

## 📸 Images

Images are optimized using Next.js Image component with support for:
- Remote images from `images.bid.cars` and `bid.cars` domains
- Automatic optimization
- Lazy loading
- Responsive sizing

## 🔧 Configuration Files

- **next.config.ts**: Next.js configuration
- **tailwind.config.ts**: Tailwind CSS configuration
- **tsconfig.json**: TypeScript configuration
- **postcss.config.mjs**: PostCSS configuration
- **.eslintrc.json**: ESLint rules

## 📝 Scripts

```json
{
  "dev": "next dev --turbopack",      // Development with Turbopack
  "build": "next build",               // Production build
  "start": "next start",               // Start production server
  "lint": "next lint",                 // Run ESLint
  "type-check": "tsc --noEmit"        // TypeScript check
}
```

## 🚧 Future Enhancements

- [ ] Add authentication system
- [ ] Implement real-time bidding
- [ ] Add user dashboard
- [ ] Integrate payment processing
- [ ] Add admin panel
- [ ] Implement i18n for content
- [ ] Add unit and integration tests
- [ ] Set up CI/CD pipeline

## 📄 License

All rights reserved © 2024 VINBID

## 🤝 Contributing

This is a private project. Please contact the project maintainers for contribution guidelines.

## 📞 Contact

For questions or support:
- Email: support@vinbid.com
- Phone: +48 726 099 099
- Hours: Mon-Fri, 9AM - 6PM EST

---

Built with ❤️ using Next.js 16 and React 19
