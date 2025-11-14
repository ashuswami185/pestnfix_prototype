# Frontend Architecture - Quick Reference Guide

## Component Hierarchy Map

```
App (Router)
├── Navbar
│   ├── Logo (text)
│   ├── NavLinks (desktop)
│   ├── ProfileDropdown / LoginButton
│   ├── BookNow Button
│   └── HamburgerMenu (mobile)
│       └── MobileNavLinks
├── Main Content (Lazy Loaded Page)
│   └── Page Routes (14 pages)
│       ├── Home Page (Complex)
│       ├── Services Page
│       ├── Service Detail Page
│       ├── Booking Pages (3)
│       ├── Auth Pages (2)
│       ├── About/Contact/Referral
│       └── Not Found Page
├── Footer
├── FloatingBookButton (context-aware)
└── PWAInstallPrompt
```

---

## Home Page Composition

```
<Home>
  ├── SEO (meta tags)
  ├── PromoBanner (20% off)
  ├── HeroSection
  │   ├── Badge
  │   ├── MainHeading
  │   ├── CTA Buttons (2)
  │   ├── TrustStats
  │   └── HeroImages
  │       ├── Desktop: BentoGrid (5 images)
  │       └── Mobile: Single image
  ├── TrustBadges
  ├── UrgencyIndicator
  ├── StatisticsSection
  ├── OfferCard
  ├── ServicesGrid (4 cards)
  ├── FeaturesGrid (4 cards)
  ├── InteractiveServiceSelector
  ├── VideoTestimonials
  ├── BeforeAfterGallery
  ├── BrandCollaboration (scrolling)
  ├── FAQSection (accordion)
  ├── ComparisonCTA
  ├── StickyContactBar (mobile)
  └── SocialProofNotification
```

---

## Design System Structure

```
CSS Variables (index.css)
├── Colors (HSL format)
│   ├── Primary: 186 67% 93%
│   ├── Secondary: 220 50% 20%
│   ├── Accent: 186 100% 88%
│   ├── Muted: 210 40% 96%
│   ├── Destructive: 0 84% 60%
│   └── Dark mode variants
├── Shadows (3 levels)
│   ├── soft, card, hover
│   └── Applied via classes
├── Gradients (2 types)
│   ├── gradient-hero
│   └── gradient-card
└── Border radius: 0.75rem (12px)

Tailwind Config (tailwind.config.ts)
├── Colors: CSS variable integration
├── Animations: fade-in, slide-in, float, etc.
├── Border radius: Dynamic via CSS var
├── Font: Poppins (default)
├── Container: Centered, 1400px max
└── Dark mode: Class strategy

Components
├── 51 Radix UI Components (styled)
├── Typography variants
├── Spacing utilities
└── Responsive modifiers (sm:, md:, lg:, xl:)
```

---

## State Management Pattern

```
useAuth Hook (use-auth.ts)
├── localStorage persistence
├── Event-based synchronization
├── getAuthUser() - retrieves from storage
├── saveAuth() - persists user + token
├── clearAuth() - logout
├── useAuth() - React hook for components
└── getAuthToken() - retrieves token

API Layer (lib/api.ts)
├── apiFetch<T>() - generic fetch wrapper
├── AuthApi
│   ├── signup()
│   ├── login()
│   └── googleAuth()
├── ContactApi
├── BookingApi
├── ServicesApi
├── OrdersApi
├── PromoApi
└── ReviewsApi

TanStack React Query
├── useQuery() - data fetching
├── useMutation() - mutations
├── Automatic caching
└── Background sync

Component Usage:
const { user, logout } = useAuth()
const { data } = useQuery(['services'], () => ServicesApi.getAll())
const mutation = useMutation((data) => BookingApi.create(data))
```

---

## Form Handling Pattern

```
Multi-Step Form (ServiceBooking.tsx)
├── State: formData object
├── Step 1: Customer Info
│   ├── name, email, phone
│   ├── address, date, timeSlot
│   └── message
├── Step 2: Promo Code
│   ├── Input field
│   ├── Validation
│   └── Discount calculation
├── Step 3: Payment Method
│   ├── Radio: Online / COD
│   └── Payment processing (Razorpay)
├── Step 4: Confirmation
│   └── Order summary
└── Validation
    ├── Required fields
    ├── Email format
    ├── Phone format
    └── Promo code validation

Form Utilities:
├── useState() for form data
├── Input change handlers
├── useToast() for feedback
├── useNavigate() for routing
└── Loading/submission states
```

---

## Responsive Design Breakpoints

```
Mobile First Strategy
├── Default (0px - 639px)
│   └── Single column, large touch targets
├── sm: 640px
│   └── Small tablets
├── md: 768px ← MOST USED
│   ├── Hamburger menu → full nav
│   ├── Hidden elements appear
│   ├── Multi-column layouts
│   └── Floating button repositions
├── lg: 1024px
│   ├── Desktop layouts
│   ├── Bento grid appears
│   ├── Expanded components
│   └── Hero carousel full featured
├── xl: 1280px
│   └── Wide desktop (rarely used)
└── 2xl: 1536px
    └── Ultra-wide (rarely used)

Component Breakpoint Patterns:
- Navigation: hidden → md:flex
- Images: lg:block hidden
- Buttons: w-full → sm:w-auto
- Text: text-sm md:text-base lg:text-lg
- Grid: grid-cols-1 → md:grid-cols-2 → lg:grid-cols-4
```

---

## Animation Patterns

```
Defined Animations (in index.css)
├── @keyframes fade-in (0.6s)
│   └── opacity: 0→1, translateY: 20px→0
├── @keyframes slide-in (0.5s)
│   └── translateX: -100%→0
├── @keyframes float (3s infinite)
│   └── translateY: oscillates
├── @keyframes scroll-left (40s infinite)
│   └── translateX: 0→-50%
└── Accordion up/down (Radix built-in)

Usage in Components:
├── .animate-fade-in → Page/card entrance
├── .animate-float → Floating button
├── .animate-scroll-left → Brand logos
├── .animate-fade-in with delay → Staggered lists
└── Transition classes
    ├── transition-all duration-300
    ├── transition-transform duration-700
    ├── transition-colors duration-200
    └── With hover states
        ├── hover:-translate-y-1 (lift)
        ├── hover:scale-105 (zoom)
        ├── hover:shadow-hover (depth)
        └── hover:text-secondary (color)
```

---

## Performance Optimization Structure

```
Code Splitting
├── Page lazy loading (14 pages)
│   └── React.lazy() + Suspense
├── Manual chunk splitting
│   ├── react-vendor (react, react-dom)
│   ├── ui-vendor (Radix UI)
│   ├── form-vendor (React Query, Zod)
│   └── utils (icons, utilities)
└── Dynamic imports for large libs

Image Optimization
├── LazyImage component
│   ├── IntersectionObserver API
│   ├── 50px rootMargin preload
│   ├── Placeholder support
│   └── native lazy attribute
└── PWA Image Caching
    ├── CacheFirst strategy
    ├── 100 max entries
    └── 30-day expiration

Bundling Strategy
├── Vite build optimization
├── ES2015 target
├── Terser minification
├── Console removal (production)
├── Tree-shaking enabled
└── Source maps disabled

PWA Caching
├── NetworkFirst API
│   ├── 60 max entries
│   └── 24-hour expiration
└── CacheFirst images
    ├── 100 max entries
    └── 30-day expiration
```

---

## Accessibility Feature Map

```
Implemented
├── Semantic HTML
│   ├── <nav>, <section>, <article>
│   ├── <button>, <label>, <form>
│   └── <main>, <footer>
├── Radix UI Components
│   ├── Built-in ARIA attributes
│   ├── Keyboard navigation
│   ├── Focus management
│   └── Screen reader support (partial)
├── ARIA Labels
│   ├── aria-label on buttons
│   ├── aria-label on icon buttons
│   ├── Form label associations
│   └── 170 total ARIA attributes
└── HTML Best Practices
    ├── Native form elements
    ├── Proper heading hierarchy
    ├── Alt text on images (some)
    └── Semantic button usage

Needs Implementation
├── Focus Indicators
│   ├── visible focus outline on all interactive elements
│   └── Keyboard focus visible state
├── Skip Links
│   └── "Skip to main content" link
├── Color Contrast
│   ├── WCAG AA testing
│   ├── AAA for critical text
│   └── Light cyan on white review
├── Touch Targets
│   ├── Minimum 48x48px buttons
│   └── Proper spacing for touch
├── Error Handling
│   ├── aria-invalid for invalid fields
│   ├── aria-describedby for error messages
│   └── role="alert" for errors
├── Live Regions
│   ├── aria-live for toast notifications
│   ├── aria-atomic for complete messages
│   └── Updates announced to screen readers
└── Form Accessibility
    ├── Step indicators for multi-step
    ├── Proper fieldset grouping
    └── Error field associations
```

---

## Component Usage Examples

### Button Component
```typescript
<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="destructive">Danger</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button disabled>Disabled</Button>
```

### Card Component
```typescript
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

### Form Components
```typescript
<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />
<Textarea placeholder="Message" />
<Button type="submit">Submit</Button>
```

### Accordion
```typescript
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question?</AccordionTrigger>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>
```

---

## Key File Reference

```
core Files
├── App.tsx                 - Router setup, page routing
├── main.tsx                - Entry point, providers
├── index.css               - Design tokens, animations

Configuration
├── vite.config.ts          - Build, PWA, optimization
├── tailwind.config.ts      - Tailwind customization
├── tsconfig.json           - TypeScript settings
└── postcss.config.js       - CSS processing

Utilities
├── lib/api.ts              - API client, endpoints
├── lib/utils.ts            - cn() utility
├── hooks/use-auth.ts       - Auth state
├── hooks/use-toast.ts      - Toast notifications

Pages (14 total)
├── pages/Home.tsx          - Landing page
├── pages/Services.tsx      - Service listing
├── pages/ServiceDetail.tsx - Service detail
├── pages/ServiceBooking.tsx - Booking wizard
├── pages/Login.tsx         - Auth
├── pages/Contact.tsx       - Contact form
└── ... 8 more pages

Components (27 custom)
├── Navbar.tsx              - Navigation
├── Footer.tsx              - Footer
├── ServiceCard.tsx         - Reusable card
├── LazyImage.tsx           - Optimized images
├── HeroCarousel.tsx        - Image carousel
├── BeforeAfterGallery.tsx  - Interactive gallery
├── FAQSection.tsx          - Accordion FAQ
├── InteractiveServiceSelector.tsx
└── ... 19 more components

UI Library (51 components)
├── ui/button.tsx
├── ui/card.tsx
├── ui/dialog.tsx
├── ui/form.tsx
├── ui/input.tsx
└── ... 46 more UI components
```

---

## Styling Quick Reference

### Text Colors
```
text-secondary        // Dark teal (primary text)
text-muted-foreground // Gray (secondary text)
text-destructive      // Red (errors)
text-white            // White text
```

### Background Colors
```
bg-secondary/5        // Very light teal
bg-white              // White
bg-muted/30           // Light gray
bg-gradient-hero      // Cyan→white gradient
```

### Shadows
```
shadow-soft           // Subtle elevation
shadow-card           // Medium elevation
shadow-hover          // Prominent elevation
shadow-xl, shadow-2xl // From Tailwind
```

### Spacing
```
p-4 (padding 16px)
m-4 (margin 16px)
gap-4 (grid gap 16px)
gap-6 (grid gap 24px)
gap-8 (grid gap 32px)
```

### Borders & Radius
```
border border-border
rounded-lg            // Via --radius
rounded-2xl
rounded-full
```

### Responsive Sizing
```
w-full sm:w-auto      // Full width → auto
h-[400px] lg:h-[700px]
text-lg md:text-xl
p-4 md:p-8
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
```

---

## Common Patterns

### Image with Overlay
```typescript
<div className="relative rounded-lg overflow-hidden">
  <img src="..." alt="..." />
  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
</div>
```

### Service Card
```typescript
<Card className="gradient-card shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-1">
  <CardHeader>
    <Icon />
    <CardTitle>{title}</CardTitle>
  </CardHeader>
  <CardContent>
    <p className="text-muted-foreground">{description}</p>
    <p className="text-2xl font-bold text-secondary">₹{price}</p>
  </CardContent>
</Card>
```

### Form Group
```typescript
<div className="space-y-2">
  <Label htmlFor="field">Label</Label>
  <Input id="field" {...register('field')} />
  {error && <p className="text-destructive text-sm">{error}</p>}
</div>
```

### Loading State
```typescript
{loading ? (
  <Loader2 className="h-8 w-8 animate-spin text-secondary" />
) : (
  <Content />
)}
```

### Toast Notification
```typescript
toast({
  title: "Success",
  description: "Action completed!",
  // variant: "destructive" // for errors
});
```

---

## Performance Checklist

When Adding New Features:

- [ ] Use lazy() for new pages
- [ ] Add Suspense fallback
- [ ] Use LazyImage for images
- [ ] Add alt text to images
- [ ] Test responsive design (md:, lg:)
- [ ] Add loading states
- [ ] Implement error boundaries
- [ ] Use custom hooks for logic
- [ ] Optimize animations (reduce-motion)
- [ ] Add accessibility attributes
- [ ] Test with keyboard navigation
- [ ] Check color contrast
- [ ] Add proper ARIA labels

---

**Last Updated**: November 11, 2025
**Technology**: React 18.3 + TypeScript + Tailwind CSS + Radix UI

