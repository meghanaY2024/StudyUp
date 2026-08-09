# StudyUp Prototype --- AI Agent Implementation Plan

## 0. Document Purpose

This document is the implementation specification for the **StudyUp**
web prototype.

It is written to be directly consumable by an AI coding agent in
**Google Antigravity IDE**.

The prototype is being built under a **2-day deadline**, so the agent
must prioritize: 1. Visual fidelity 2. Login → Signup navigation 3.
Splash/logo animation 4. Responsive behavior 5. Clean, reusable
components 6. Fast implementation over unnecessary backend complexity

Do **not** expand the scope unless explicitly instructed.

------------------------------------------------------------------------

# 1. Product Context

## Product

**StudyUp** is a short-form educational learning platform inspired by
the interaction model of social media feeds.

Users will eventually be able to discover educational content across
domains such as:

-   AI / ML
-   Programming
-   Finance
-   Hardware
-   Cybersecurity
-   Data Science
-   Business
-   Design
-   Other educational domains

For this prototype, the current task is specifically the **opening
experience and authentication flow**.

------------------------------------------------------------------------

# 2. Current Scope

Build these pages/features:

### Required

-   Splash screen
-   StudyUp logo animation
-   Smooth splash → login transition
-   Login page
-   Phone number field
-   Password field
-   Small Sign In button
-   Sign-up footer message
-   Working Sign Up anchor/navigation
-   Signup/Register page
-   Consistent dark burgundy/black/pink visual system
-   Desktop and mobile responsive layouts

### Not required yet

Do NOT implement:

-   OAuth
-   Real SMS OTP
-   Real password reset
-   Complex authentication backend
-   Social login
-   Recommendation engine
-   Educational feed
-   Creator dashboard
-   Payment system

Authentication can initially be **prototype/mock authentication** unless
a backend already exists.

------------------------------------------------------------------------

# 3. Visual Reference

## Source of truth

The uploaded reference image is:

`d880bcf7-8269-4e91-bca0-82142818c437.png`

Use this image as the visual reference for the **StudyUp logo, dark
atmosphere, pink accent, typography hierarchy, and overall premium
visual direction**.

### Important

Do NOT use the entire screenshot as the application logo.

The logo shown in the reference is:

-   Stylized pink "S/N"-like mark
-   "StudyUp" wordmark
-   Light/white wordmark
-   Pink accent

If a standalone logo asset is available, use it.

If no standalone asset exists, create a clean SVG/text-based equivalent
or isolate the logo asset without recreating the surrounding
phone/mockup.

------------------------------------------------------------------------

# 4. Brand Direction

## Overall feeling

The website should feel:

-   Premium
-   Modern
-   Dark
-   Youth-oriented
-   Tech-focused
-   Educational
-   Social-media inspired
-   Minimal
-   Slightly futuristic

Avoid making it look like a traditional LMS.

Do NOT use: - Bright white backgrounds - Generic blue education-app
styling - Heavy gradients everywhere - Excessive cards - Corporate
dashboard aesthetics

------------------------------------------------------------------------

# 5. Color System

The entire website must use a consistent palette derived from the
provided reference.

## Core colors

``` text
--bg-primary:       #030101
--bg-secondary:     #150509
--bg-burgundy:      #290A11
--bg-burgundy-dark: #350A12

--accent-primary:   #DA1D4B
--accent-bright:    #FF1F5A
--accent-soft:      #B21A3D

--text-primary:     #FFFFFF
--text-secondary:   #C7BFC1
--text-muted:       #8E8588

--border-dark:      #332126
--input-bg:         #242124
--input-border:     #3A3437
```

These values are starting design tokens. The agent may make tiny
adjustments when necessary for contrast and visual fidelity, but must
preserve the same visual family.

## Color rules

-   Background should remain predominantly black.
-   Burgundy should appear as a subtle atmospheric layer.
-   Pink should be reserved for important actions and branding.
-   White should be used for primary text.
-   Gray should be used for secondary text and placeholders.
-   Do not introduce unrelated accent colors.

------------------------------------------------------------------------

# 6. Typography

Use a modern sans-serif font.

Preferred order:

1.  Inter
2.  Manrope
3.  Geist
4.  System sans-serif fallback

Typography hierarchy:

``` text
Logo:            Medium/Semibold
Page heading:    Bold
Subtitle:        Regular
Field label:     Medium
Input text:      Regular
Button:          Semibold
Footer text:     Regular
Link:            Medium/Semibold
```

Avoid decorative fonts.

------------------------------------------------------------------------

# 7. Application Routes

Use a simple route structure.

``` text
/
├── /login
└── /signup
```

Recommended behavior:

``` text
/ 
  → Splash
  → /login

/login
  → /signup

/signup
  → /login
```

If the existing project uses another routing structure, preserve the
existing architecture and adapt these routes rather than introducing
unnecessary dependencies.

------------------------------------------------------------------------

# 8. Splash Screen

## Goal

When the user first opens the website, the StudyUp logo should appear
prominently for approximately **2 seconds**, then smoothly move upward
and reveal the login page underneath.

## Sequence

``` text
Page loads
   ↓
Dark background
   ↓
StudyUp logo appears in center
   ↓
Logo remains visible
   ↓
Approximately 2 seconds
   ↓
Logo smoothly slides upward
   ↓
Login page becomes visible
```

## Animation requirements

The animation must feel:

-   Smooth
-   Premium
-   Fast
-   Intentional
-   Not cartoonish

Recommended timing:

``` text
Logo entrance:
300–500ms

Visible hold:
~1200–1500ms

Slide-up:
600–800ms

Total:
~2 seconds
```

Use CSS transitions/keyframes where possible.

Avoid heavy animation libraries unless the project already uses one.

## Suggested animation

Initial:

``` text
opacity: 0
transform: translateY(20px) scale(0.98)
```

Then:

``` text
opacity: 1
transform: translateY(0) scale(1)
```

Exit:

``` text
opacity: 0
transform: translateY(-120px)
```

The login page should be positioned behind/under the splash so the
transition feels like the splash is moving away rather than navigating
to a completely unrelated page.

## Important

Do not make the user wait longer than necessary.

The splash should only run on the initial application entry, not every
time the user switches between Login and Signup.

------------------------------------------------------------------------

# 9. Login Page

## Layout

Desktop:

``` text
------------------------------------------------
|                                              |
|                 StudyUp                      |
|                                              |
|               Welcome Back                   |
|                                              |
|          Please enter your details           |
|                                              |
|          Phone Number                        |
|          [ +91 | Phone number ]              |
|                                              |
|          Password                            |
|          [ •••••••••••       👁 ]            |
|                                              |
|                 Sign In                      |
|                                              |
|                                              |
|      New to this App?  Sign Up               |
|                                              |
------------------------------------------------
```

Mobile:

Use a full-height layout with comfortable horizontal padding.

------------------------------------------------------------------------

# 10. Login Branding

The StudyUp logo should remain visible on the login page.

Recommended hierarchy:

``` text
[StudyUp Logo]

Welcome Back

Please enter your details to sign in
```

Do not make the logo excessively large.

The reference image should guide the proportions.

------------------------------------------------------------------------

# 11. Login Form

## Field 1 --- Phone Number

Label:

``` text
Phone Number
```

Placeholder:

``` text
Enter your phone number
```

Recommended structure:

``` text
[ +91 ] [ Enter your phone number ]
```

The country code can initially default to `+91` for the prototype.

Do not implement a complicated country selector unless required later.

### Validation

-   Required
-   Numeric input
-   Reasonable phone number length
-   Show a small inline error if invalid

Example:

``` text
Please enter a valid phone number.
```

------------------------------------------------------------------------

# 12. Password

Label:

``` text
Password
```

Placeholder:

``` text
Enter your password
```

Requirements:

-   Password should be masked
-   Include show/hide password icon
-   Icon must be clickable
-   Input must be accessible

Do not implement password recovery in this prototype unless explicitly
requested.

------------------------------------------------------------------------

# 13. Sign In Button

The user specifically wants a **small Sign In button below the
password**.

Use:

``` text
Sign In
```

The button should be smaller and cleaner than a large full-screen CTA.

Recommended:

``` text
height: 44–48px
border-radius: 10–14px
```

Color:

``` text
background: #DA1D4B
```

Hover:

``` text
background: #FF1F5A
```

Active:

Slight scale-down or brightness reduction.

Disabled:

Use a muted version of the accent color.

------------------------------------------------------------------------

# 14. Footer Signup Message

At the bottom of the login content:

``` text
New to this App? Sign Up
```

Only **Sign Up** should be visually highlighted/clickable.

Example:

``` text
New to this App?  Sign Up
                  ^^^^^^^
```

Use the pink accent for the Sign Up link.

## Required behavior

Clicking **Sign Up** must navigate to:

``` text
/signup
```

This must be a real anchor/link or router navigation.

Do NOT make it a fake button.

Recommended semantic implementation:

``` html
<a href="/signup">Sign Up</a>
```

If the application uses client-side routing, use the framework's
equivalent navigation component while preserving anchor semantics.

------------------------------------------------------------------------

# 15. Signup/Register Page

The signup page should visually belong to the same application.

## Heading

``` text
Create Account
```

Subtitle:

``` text
Start your learning journey with StudyUp
```

## Suggested fields

``` text
Full Name
Phone Number
Password
Confirm Password
```

Primary action:

``` text
Create Account
```

Footer:

``` text
Already have an account? Sign In
```

`Sign In` must navigate back to:

``` text
/login
```

------------------------------------------------------------------------

# 16. Signup Prototype Behavior

For this prototype:

-   Validate required fields
-   Validate phone number
-   Validate password
-   Confirm password must match
-   On successful mock registration, either:
    -   redirect to `/login`, or
    -   show a success state

Preferred prototype behavior:

``` text
Create Account
      ↓
Success
      ↓
Redirect to Login
```

Do not implement real SMS verification unless explicitly requested.

------------------------------------------------------------------------

# 17. Login Mock Behavior

For prototype purposes:

``` text
Phone Number
Password
      ↓
Sign In
      ↓
Basic validation
      ↓
Success
```

If no backend exists, use a temporary mock success.

Example:

``` text
if phone && password:
    loginSuccess()
else:
    showValidationError()
```

Do NOT pretend that real authentication has happened if no backend
exists.

Keep the mock logic isolated so real authentication can replace it
later.

------------------------------------------------------------------------

# 18. Responsive Design

The website must work on:

### Mobile

``` text
320px+
```

### Tablet

``` text
768px+
```

### Desktop

``` text
1024px+
```

### Large desktop

``` text
1440px+
```

Mobile should be the primary reference because the product is inspired
by short-form mobile content.

Desktop should not simply stretch the mobile form across the entire
screen.

Use a centered authentication container with a maximum width.

Recommended:

``` text
max-width: 420px
```

------------------------------------------------------------------------

# 19. Background Treatment

The reference has a dark burgundy atmospheric appearance.

Recreate this with CSS rather than using the entire reference screenshot
as the website background.

Possible structure:

``` text
body
 └── dark base
      ├── subtle burgundy radial glow
      └── very subtle pink glow near branding/CTA
```

Example concept:

``` css
background:
  radial-gradient(
    circle at 50% 10%,
    rgba(90, 10, 25, 0.30),
    transparent 45%
  ),
  #030101;
```

Keep it subtle.

The background must not compete with the login form.

------------------------------------------------------------------------

# 20. UI Components

Create reusable components instead of writing one giant page.

Recommended:

``` text
components/
├── brand/
│   └── StudyUpLogo
│
├── auth/
│   ├── AuthLayout
│   ├── PhoneInput
│   ├── PasswordInput
│   ├── AuthButton
│   ├── AuthFooter
│   └── FormField
│
└── splash/
    └── SplashScreen
```

If the existing project has a different structure, follow the existing
convention.

------------------------------------------------------------------------

# 21. Design Tokens

Create centralized tokens.

Example:

``` css
:root {
  --color-bg-primary: #030101;
  --color-bg-secondary: #150509;
  --color-bg-burgundy: #290A11;

  --color-accent: #DA1D4B;
  --color-accent-bright: #FF1F5A;

  --color-text-primary: #FFFFFF;
  --color-text-secondary: #C7BFC1;
  --color-text-muted: #8E8588;

  --color-input: #242124;
  --color-border: #332126;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
}
```

Do not hardcode random colors throughout the application.

------------------------------------------------------------------------

# 22. Accessibility

Minimum requirements:

-   Every input must have a label
-   Buttons must have accessible names
-   Password visibility button must have an accessible label
-   Keyboard navigation must work
-   Focus states must be visible
-   Color contrast must remain readable
-   Do not rely only on color to communicate errors

Example:

``` text
aria-label="Show password"
aria-label="Hide password"
```

------------------------------------------------------------------------

# 23. Error States

Keep errors minimal and clean.

Example:

``` text
Phone Number
[ 987654321 ]

Please enter a valid phone number.
```

Use the existing red/pink family rather than introducing bright
unrelated colors.

Do not display huge error banners.

------------------------------------------------------------------------

# 24. Loading State

When Sign In or Create Account is submitted:

``` text
Sign In → Signing in...
Create Account → Creating account...
```

Disable duplicate submissions while processing.

For mock authentication, a short artificial loading state is acceptable
for prototype presentation, but do not make it unnecessarily slow.

------------------------------------------------------------------------

# 25. Project Structure

Recommended structure:

``` text
src/
├── assets/
│   └── brand/
│       └── studyup-logo.*
│
├── components/
│   ├── auth/
│   ├── brand/
│   └── splash/
│
├── pages/
│   ├── Login/
│   └── Signup/
│
├── routes/
│
├── styles/
│   ├── tokens.css
│   └── globals.css
│
├── utils/
│   └── validation.*
│
└── App.*
```

Adapt to the existing framework.

Do not restructure the entire project if a working architecture already
exists.

------------------------------------------------------------------------

# 26. Agent Implementation Order

The AI coding agent should follow this order.

## Phase 1 --- Inspect

Before modifying code:

1.  Inspect the existing repository.
2.  Identify framework.
3.  Identify package manager.
4.  Identify current routing.
5.  Identify existing styling system.
6.  Identify whether authentication already exists.
7.  Identify whether a logo asset already exists.
8.  Do NOT delete existing working code unnecessarily.

------------------------------------------------------------------------

## Phase 2 --- Establish Design System

Create:

-   Color tokens
-   Typography tokens
-   Global background
-   Button styles
-   Input styles
-   Link styles
-   Responsive container

Verify that the design matches the supplied reference.

------------------------------------------------------------------------

## Phase 3 --- Build Logo Component

Create reusable:

``` text
<StudyUpLogo />
```

Requirements:

-   Correct StudyUp branding
-   Responsive sizing
-   Optional width/size prop if useful
-   No duplicated logo markup

------------------------------------------------------------------------

## Phase 4 --- Build Splash Screen

Create:

``` text
<SplashScreen />
```

Requirements:

-   Logo centered
-   Dark background
-   Approximately 2-second sequence
-   Smooth upward slide
-   Fade/transform transition
-   Runs once on initial app entry

------------------------------------------------------------------------

## Phase 5 --- Build Login

Create:

``` text
<LoginPage />
```

Implement:

-   Logo
-   Welcome Back
-   Subtitle
-   Phone input
-   Password input
-   Show/hide password
-   Small Sign In button
-   Validation
-   Signup footer
-   Working Signup navigation

------------------------------------------------------------------------

## Phase 6 --- Build Signup

Create:

``` text
<SignupPage />
```

Implement:

-   Full name
-   Phone
-   Password
-   Confirm password
-   Create Account
-   Validation
-   Login navigation

------------------------------------------------------------------------

## Phase 7 --- Connect Navigation

Required:

``` text
/ → Splash → /login

/login → /signup

/signup → /login
```

Do not reload the entire application unnecessarily when navigating
between authentication pages if client-side routing is available.

------------------------------------------------------------------------

## Phase 8 --- Responsive Polish

Test:

-   320px
-   375px
-   430px
-   768px
-   1024px
-   1440px

Fix:

-   overflow
-   spacing
-   input widths
-   button sizing
-   logo sizing
-   text wrapping
-   footer positioning

------------------------------------------------------------------------

# 27. Acceptance Criteria

The implementation is considered complete only when ALL of these are
true.

## Splash

-   [ ] StudyUp logo appears on initial load
-   [ ] Logo is centered
-   [ ] Splash lasts approximately 2 seconds
-   [ ] Logo smoothly slides upward
-   [ ] Login content appears naturally after the animation
-   [ ] Animation does not feel abrupt
-   [ ] Splash does not repeat during Login ↔ Signup navigation

## Login

-   [ ] StudyUp logo is visible
-   [ ] "Welcome Back" heading exists
-   [ ] Subtitle exists
-   [ ] Phone number field exists
-   [ ] Password field exists
-   [ ] Password can be shown/hidden
-   [ ] Sign In button exists below password
-   [ ] Validation works
-   [ ] Footer says "New to this App? Sign Up"
-   [ ] Sign Up is clickable
-   [ ] Sign Up navigates to `/signup`

## Signup

-   [ ] Create Account heading exists
-   [ ] Full name field exists
-   [ ] Phone field exists
-   [ ] Password field exists
-   [ ] Confirm password field exists
-   [ ] Create Account button exists
-   [ ] Validation works
-   [ ] Sign In link works
-   [ ] Sign In returns to `/login`

## Design

-   [ ] Entire authentication experience uses the dark
    black/burgundy/pink palette
-   [ ] No unrelated colors dominate the interface
-   [ ] Responsive on mobile
-   [ ] Responsive on desktop
-   [ ] No horizontal scrolling
-   [ ] Buttons have hover/active states
-   [ ] Inputs have focus states
-   [ ] Typography is consistent
-   [ ] Spacing is consistent
-   [ ] UI feels premium rather than like a default template

------------------------------------------------------------------------

# 28. Important Agent Constraints

The coding agent MUST:

1.  Inspect before modifying.
2.  Reuse existing project dependencies where possible.
3.  Avoid unnecessary package installation.
4.  Avoid replacing the existing framework.
5.  Avoid rewriting unrelated files.
6.  Keep components modular.
7.  Keep authentication logic isolated.
8.  Keep design tokens centralized.
9.  Make navigation actually functional.
10. Test the application after implementation.
11. Fix console errors.
12. Fix broken routes.
13. Verify the splash animation.
14. Verify mobile responsiveness.

The coding agent MUST NOT:

-   Build unrelated features.
-   Add social login.
-   Add payment functionality.
-   Build a recommendation algorithm.
-   Build the educational feed yet.
-   Add unnecessary animations.
-   Use the provided screenshot as a full-page background.
-   Create a generic blue/white LMS design.
-   Replace the StudyUp branding.
-   Add random colors.
-   Leave placeholder links that do nothing.
-   Make Sign Up a non-functional button.
-   Break existing project functionality.

------------------------------------------------------------------------

# 29. Prototype Priority

If time becomes limited, prioritize in this exact order:

``` text
P0 — Must work
├── Splash animation
├── StudyUp branding
├── Login page
├── Phone + password
├── Sign In
├── Signup navigation
└── Signup page

P1 — Must look polished
├── Color system
├── Responsive layout
├── Input states
├── Button states
├── Typography
└── Transitions

P2 — Nice to have
├── Mock loading state
├── Form success state
└── Subtle background animation
```

Never sacrifice P0 functionality for P2 visual effects.

------------------------------------------------------------------------

# 30. Final User Journey

The final prototype should feel like this:

``` text
USER OPENS STUDYUP
        ↓
    SPLASH SCREEN
        ↓
StudyUp logo appears
        ↓
~2 seconds
        ↓
Logo smoothly slides upward
        ↓
      LOGIN
        ↓
Phone Number
        ↓
Password
        ↓
     Sign In
        ↓
   [future home]

OR

      LOGIN
        ↓
"New to this App? Sign Up"
        ↓
     SIGN UP
        ↓
Create Account
        ↓
Successful registration
        ↓
      LOGIN
```

------------------------------------------------------------------------

# 31. Definition of Done

The authentication prototype is done when a first-time visitor can open
the website and experience a polished flow from:

**StudyUp splash → Login → Signup → Login**

without encountering:

-   broken navigation
-   console errors
-   layout overflow
-   missing assets
-   inconsistent colors
-   dead buttons
-   unfinished placeholder UI

The experience should look sufficiently polished that it can be shown
directly in a hackathon/product demo.

------------------------------------------------------------------------

# 32. Future Scope --- DO NOT IMPLEMENT NOW

These are intentionally outside the current 2-day authentication scope:

``` text
Personalized Feed
Short-form Educational Videos
Explore
Categories
Creator Profiles
Creator Studio
Likes
Comments
Saves
Following
Learning Paths
AI Tutor
AI Quiz
Progress Tracking
Streaks
Gamification
Content Moderation
Recommendation Engine
Real Authentication
OTP Verification
OAuth
Notifications
Monetization
```

The current job is to make the **front door of StudyUp** excellent.
