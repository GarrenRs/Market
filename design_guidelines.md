# CODEXX Platform - Design Guidelines

## Design Approach

**Selected Approach**: Hybrid - Custom Premium Design System
**Justification**: CODEXX requires a sophisticated, trustworthy enterprise marketplace with specific brand identity (Gold-Black luxury theme). The platform combines utility-focused dashboards with premium marketplace aesthetics. Drawing inspiration from **Stripe** (clarity in financial interfaces) and **Upwork** (marketplace trust signals), while maintaining the distinctive gold-luxury positioning.

**Core Principles**:
1. **Premium Trust**: Gold accent conveys value and exclusivity
2. **Functional Clarity**: Complex workflows must be immediately understandable
3. **Bilingual Excellence**: Seamless RTL/LTR transitions without layout breaks
4. **Information Density**: Rich data display without overwhelming users

---

## Typography System

**Font Family**: Cairo Variable Font (all weights)
- **Headings**: Cairo 700 (Bold) - naturally supports Arabic and Latin
- **Subheadings**: Cairo 600 (SemiBold)
- **Body Text**: Cairo 400 (Regular)
- **Captions/Meta**: Cairo 300 (Light)

**Scale** (desktop):
- H1: 48px (Hero sections)
- H2: 36px (Page titles)
- H3: 28px (Section headers)
- H4: 20px (Card titles)
- Body: 16px
- Small: 14px
- Captions: 12px

**Mobile Scale**: Reduce by 20% (H1: 38px, H2: 30px, etc.)

**Line Heights**: 1.6 for body text, 1.2 for headings

**RTL/LTR Handling**: Use `dir` attribute on root, Cairo naturally handles both scripts beautifully

---

## Layout System

**Spacing Primitives** (Tailwind units):
- **Micro spacing**: 1, 2 (4px, 8px) - icon gaps, tight spacing
- **Standard spacing**: 4, 6, 8 (16px, 24px, 32px) - component padding, gaps
- **Section spacing**: 12, 16, 20 (48px, 64px, 80px) - vertical rhythm
- **Large spacing**: 24, 32 (96px, 128px) - major section breaks

**Grid System**:
- Container: `max-w-7xl mx-auto px-4 lg:px-8`
- Dashboard: Sidebar (280px fixed) + Main content (fluid)
- Marketplace: 3-column grid (lg:grid-cols-3 md:grid-cols-2 grid-cols-1)
- Forms: Single column max-w-2xl for optimal readability

**Breakpoints**: Follow Tailwind defaults (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

---

## Component Library

### Navigation & Structure

**Main Navigation** (Logged Out):
- Sticky header with logo left, language switcher + CTA right
- Semi-transparent black background (bg-black/90) with backdrop blur
- Gold underline on hover for nav links
- Gold CTA button with hover state (lighter gold #F5D76E)

**Dashboard Sidebar**:
- Fixed 280px width, full height, black background (#000000)
- Navigation items: white text with gold left border on active
- Section dividers using subtle gray (#1C1C1C)
- User profile card at top with avatar, name, role badge
- Logout button at bottom with red accent for clarity

**Mobile Navigation**: Hamburger menu transforming to full-screen overlay with gold accent lines

### Cards & Containers

**Service Cards** (Marketplace):
- White background with subtle shadow (shadow-lg)
- Rounded corners (rounded-xl)
- Service thumbnail image (16:9 aspect ratio)
- Gold badge for verified providers (top-right)
- Price displayed in large gold text (#D4AF37)
- Star ratings with gold stars
- Hover: Subtle lift (transform scale 1.02) + enhanced shadow

**Dashboard Cards**:
- Dark theme (#1C1C1C background)
- White text with gold accents for key metrics
- Minimalist borders (border-gray-800)
- Status indicators: green (active), yellow (pending), red (issues)

### Forms & Inputs

**Input Fields**:
- Height: h-12 (48px touch target)
- Background: #1C1C1C (dark) with white text
- Border: 2px solid transparent, focus: gold border (#D4AF37)
- Padding: px-4
- Error state: red border with red text below

**Buttons**:
- **Primary**: Gold background (#D4AF37), black text, px-8 py-3, rounded-lg
  - Hover: Lighter gold (#F5D76E)
- **Secondary**: Transparent with gold border, gold text
  - Hover: Gold background with black text
- **Tertiary**: Text-only gold links with underline on hover

**Select Dropdowns**: Match input styling with chevron icon in gold

### Data Display

**Tables** (Transactions, Projects):
- Zebra striping with alternating #000000 and #1C1C1C rows
- Gold header row with white text
- Column padding: px-6 py-4
- Responsive: Stack on mobile with card layout
- Sortable columns with gold sort indicators

**Status Badges**:
- Small pill shape (rounded-full px-3 py-1)
- Color-coded: Green (completed), Yellow (in progress), Red (cancelled), Blue (pending)
- Subtle opacity for background, solid for text

**Progress Indicators** (Milestone tracking):
- Horizontal stepper with gold active states
- Checkmarks for completed steps in gold
- Gray for pending steps

### Messaging & Chat

**Chat Interface**:
- Two-column: Contact list (320px) + Message area (fluid)
- Contact list: Dark background with gold highlight on active chat
- Messages: White bubbles for received, gold for sent
- Timestamp in small gray text (Cairo 300)
- File attachments shown with icon + filename in bordered container

**Notifications**:
- Toast style (top-right position)
- Gold icon for info, green for success, red for errors
- Auto-dismiss after 5 seconds
- Subtle slide-in animation

### Special Components

**Contract Signing Interface**:
- Clean white background for legal clarity
- Document preview with scroll
- Signature pad with gold border
- Progress tracker showing payment milestones
- Prominent "Sign & Agree" gold button

**Payment Escrow Display**:
- Visual breakdown of payment splits
- Gold progress bars showing fund allocation
- Clear typography hierarchy for amounts
- Trust indicators (lock icons, security badges)

---

## Key Page Layouts

### Homepage (Marketing)
**Hero Section** (85vh):
- Large hero image: Modern tech/collaboration workspace (full-width, subtle overlay)
- Centered headline (H1) with subheading in white text
- Dual CTA buttons (gold primary + outlined secondary) with backdrop blur background
- Trust indicators below: "10,000+ Projects Completed" with gold numbers

**Features Section**:
- 3-column grid (lg) showcasing core features
- Each card: Icon (gold), title, description, "Learn More" link
- Generous spacing (py-20)

**Testimonials**:
- 2-column grid with customer photos (circular avatars)
- Quote in larger text with gold quotation marks
- Star ratings in gold
- Company logos in subtle gray

**CTA Section**:
- Full-width gold background
- Centered content with compelling copy
- Large white button for contrast
- Supporting text about free trial or demo

### Dashboard
- Fixed sidebar (280px) + Main content area
- Top bar: Page title (H2), breadcrumbs, action buttons (aligned right)
- Content grid: 4-column stat cards at top (gold metrics)
- Below: Recent activity table or project list
- Quick actions floating button (bottom-right, gold)

### Marketplace
- Filter sidebar (280px): Categories, price range, ratings with gold checkboxes/sliders
- Main grid: 3-column service cards with pagination at bottom
- Sort controls: Dropdown in top-right (gold accent on active)
- Search bar: Full-width at top with gold search icon

### Contract/Agreement Page
- Split layout: 60% document preview + 40% details sidebar
- Document: Clean white background, readable typography (Cairo 400)
- Sidebar: Gold-accented milestone breakdown, escrow details, sign button
- Footer: Terms checkbox + final CTA

---

## Images

**Hero Image**: Professional co-working space or diverse team collaborating on laptops, warm lighting, modern setting. Full-width, subtle dark overlay (opacity 40%) for text readability.

**Service Cards**: Include representative thumbnails - mockups of digital products, team photos, or abstract tech imagery (minimum 400x225px).

**Testimonials**: Real customer headshots (circular crop, 80x80px)

**Trust Badges**: Partner logos in footer (grayscale, gold on hover)

**Empty States**: Use custom illustrations in gold-black theme for empty dashboards/marketplace

---

## Accessibility & Interactions

- Focus states: 2px gold outline with 4px offset
- Keyboard navigation: Clear visual indicators
- Color contrast: All text meets WCAG AA (white on black, gold only for accents/large text)
- Animations: Minimal and purposeful - subtle hover lifts, smooth transitions (duration-200)
- Loading states: Gold spinner or skeleton screens in #1C1C1C
- Error messages: Red text with icon, clear actionable guidance

**Animation Constraints**: Use sparingly - only for:
- Page transitions (fade)
- Hover states (subtle scale/shadow)
- Loading indicators
- Success confirmations (checkmark animation)

---

**Design Philosophy**: Every pixel serves a purpose. The gold accent is reserved for primary actions, key metrics, and active states - maintaining its premium perception. Black provides sophistication and focus, while white text ensures clarity. The Cairo font bridges Arabic and English seamlessly, reinforcing CODEXX's global vision.