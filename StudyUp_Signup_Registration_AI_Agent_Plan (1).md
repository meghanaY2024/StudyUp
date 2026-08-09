# StudyUp --- Signup / Registration Page Implementation Plan

## 0. Purpose

This is an AI-agent-readable implementation specification for adding the
**Signup / Registration page** to the existing StudyUp prototype.

The **Login page is already completed**.

The required flow is:

``` text
Login
  ↓
Tap "Sign Up"
  ↓
Registration page
```

The prototype has a **2-day deadline**, so keep implementation focused
and avoid unnecessary features.

------------------------------------------------------------------------

# 1. Required Registration Page

The page must contain:

### Header

``` text
Get Started
```

### Subtitle

``` text
Create your account to begin your learning journey.
```

### Registration form

Exactly these fields:

1.  Name
2.  Mobile No.
3.  Password

### Primary action

``` text
Register
```

Do not add Email, Confirm Password, OTP, social login, date of birth, or
other fields unless explicitly requested later.

------------------------------------------------------------------------

# 2. Visual Reference

The uploaded image is the layout/style reference:

`bf9fe0d2-49e6-4ef9-bd58-6a2ce5cb3cbc.png`

The reference shows:

-   Dark/black background
-   Deep navy/blue atmosphere
-   Blue borders
-   Blue input icons
-   Rounded form container
-   Rounded input fields
-   Bright blue Register button
-   White heading
-   Muted gray subtitle
-   Minimal premium UI

## Critical rule

The **existing completed Login page is the primary source of truth for
colors and styling**.

The new Registration page must look like the same application.

Reuse the Login page's:

-   Background
-   Color palette
-   Typography
-   Border treatment
-   Border radius
-   Input styling
-   Button styling
-   Icon system
-   Spacing
-   Responsive behavior

Do not redesign the Login page.

------------------------------------------------------------------------

# 3. Page Layout

Use this hierarchy:

``` text
                 Get Started

       Create your account to begin
            your learning journey.


       ┌────────────────────────────┐
       │                            │
       │  👤  Name                  │
       │                            │
       │  📱  Mobile No.            │
       │                            │
       │  🔒  Password         👁   │
       │                            │
       │          Register          │
       │                            │
       └────────────────────────────┘
```

The actual icons must use the same icon library/style as the existing
Login page.

------------------------------------------------------------------------

# 4. Header

Text:

``` text
Get Started
```

Requirements:

-   White
-   Center aligned
-   Same font family as Login
-   Same typography hierarchy
-   Prominent but not oversized

Suggested size:

``` text
32px desktop
28px mobile
```

If the existing Login page already defines heading tokens, reuse those
instead.

------------------------------------------------------------------------

# 5. Subtitle

Exact text:

``` text
Create your account to begin your learning journey.
```

Requirements:

-   Center aligned
-   Muted secondary color
-   Smaller than heading
-   Comfortable line height
-   Same typography system as Login

------------------------------------------------------------------------

# 6. Registration Container

Create a centered form container visually matching the Login page.

Suggested:

``` text
max-width: 380–420px
width: calc(100% - 32px)
```

The container should have:

-   Dark/deep navy surface
-   Subtle blue border
-   Rounded corners
-   Comfortable internal padding
-   Optional subtle glass effect only if Login already uses it

Do not use a white card.

------------------------------------------------------------------------

# 7. Name Field

Placeholder:

``` text
Name
```

Use a user/profile icon.

Example:

``` text
[ user icon ]   Name
```

Requirements:

-   Text input
-   Required
-   Focus state
-   Validation
-   Keyboard accessible

Validation:

``` text
Please enter your name.
```

------------------------------------------------------------------------

# 8. Mobile Number Field

Placeholder:

``` text
Mobile No.
```

Use a phone/mobile icon.

Requirements:

-   Telephone input
-   Required
-   Mobile-friendly numeric keyboard
-   Basic phone-number validation
-   Same styling as Login inputs

If Login already has a country-code component, reuse it.

Otherwise do not create a complex country selector.

Validation:

``` text
Please enter a valid mobile number.
```

------------------------------------------------------------------------

# 9. Password Field

Placeholder:

``` text
Password
```

Use a lock icon.

Include an eye / eye-off control.

Requirements:

-   Password input
-   Masked by default
-   Show/hide password
-   Same icon treatment as Login
-   Accessible visibility control

Use:

``` text
aria-label="Show password"
```

and:

``` text
aria-label="Hide password"
```

------------------------------------------------------------------------

# 10. Register Button

Text:

``` text
Register
```

The button must match the **existing Login page's primary button
styling**.

The provided reference uses bright blue, but if the completed Login page
uses a different blue shade, reuse the exact Login design token.

Requirements:

-   Rounded corners
-   White text
-   Hover state
-   Active state
-   Disabled state
-   Comfortable touch target

------------------------------------------------------------------------

# 11. Register Behavior

For the prototype, use mock registration if no backend exists.

Flow:

``` text
Name
Mobile No.
Password
      ↓
Register
      ↓
Validate
      ↓
Success
      ↓
Login
```

Recommended:

``` text
Register
  ↓
Short loading state
  ↓
Registration successful
  ↓
Redirect to /login
```

Do not implement real SMS/OTP functionality.

Keep mock registration logic isolated so real authentication can be
added later.

------------------------------------------------------------------------

# 12. Validation

## Name

Required.

If empty:

``` text
Please enter your name.
```

## Mobile No.

Required and reasonably validated.

If invalid:

``` text
Please enter a valid mobile number.
```

## Password

Required.

If empty:

``` text
Please enter a password.
```

Keep error messages subtle and consistent with the Login page.

------------------------------------------------------------------------

# 13. Navigation

The existing Login page contains:

``` text
New to this App? Sign Up
```

The **Sign Up** element must navigate to the Registration page.

Preferred route:

``` text
/signup
```

If the existing application uses `/register`, preserve that convention.

Required flow:

``` text
/login
   ↓
Sign Up
   ↓
/signup
```

After successful registration:

``` text
/signup
   ↓
Register
   ↓
Success
   ↓
/login
```

Use the existing routing system.

Do not reload the entire application unnecessarily.

------------------------------------------------------------------------

# 14. Components

Reuse existing Login components wherever possible.

Preferred structure:

``` text
components/
├── auth/
│   ├── FormField
│   ├── PasswordInput
│   ├── AuthButton
│   └── AuthContainer
│
└── brand/
    └── StudyUpLogo

pages/
├── Login
└── Signup
```

If these already exist, reuse them.

Do not duplicate:

-   Input components
-   Password components
-   Buttons
-   Logo
-   Auth container

unless technically necessary.

------------------------------------------------------------------------

# 15. Icons

Use the same icon library already used by Login.

Required concepts:

``` text
Name       → user/profile icon
Mobile No. → phone/mobile icon
Password   → lock icon
Password   → eye / eye-off
```

Do not introduce multiple icon libraries.

------------------------------------------------------------------------

# 16. Color System

## Critical rule

Do not invent a new palette.

Inspect the completed Login page and reuse its exact tokens.

The expected visual family from the supplied reference is:

``` text
Background:
Near-black / deep navy

Surface:
Very dark navy

Border:
Dark blue

Accent:
Bright blue

Primary text:
White

Secondary text:
Muted gray / blue-gray

Icons:
Blue

Button:
Bright blue
```

If the Login page has CSS variables such as:

``` css
--background
--surface
--border
--primary
--text-primary
--text-secondary
```

use those variables directly.

Do not hardcode new colors inside Signup components.

------------------------------------------------------------------------

# 17. Typography

Use exactly the same typography system as Login.

Do not install a new font unless necessary.

Maintain this hierarchy:

``` text
Heading
  ↓
Subtitle
  ↓
Form
  ↓
Register button
```

------------------------------------------------------------------------

# 18. Responsive Design

Test at:

``` text
320px
375px
430px
768px
1024px
1440px
```

## Mobile

-   Form fills available width with safe margins.
-   Inputs are easy to tap.
-   Register button is easy to tap.
-   Heading does not wrap unnecessarily.
-   No horizontal scrolling.

## Desktop

-   Form is centered.
-   Use a reasonable max width.
-   Do not stretch the form across the screen.

------------------------------------------------------------------------

# 19. Background

Use the same background treatment as Login.

If Login uses:

-   radial glow
-   gradient
-   subtle particles
-   glassmorphism
-   background image

reuse the same system.

The Login and Signup pages should feel like one continuous application.

------------------------------------------------------------------------

# 20. Page Transition

A subtle transition from Login → Signup is optional.

If implemented:

``` text
fade
or
small vertical slide
```

Recommended:

``` text
200–350ms
```

Do not use a dramatic animation.

The major splash animation is already part of the application's initial
entry experience.

------------------------------------------------------------------------

# 21. Agent Instructions --- Inspect First

Before changing code, the AI agent MUST:

1.  Inspect the repository.
2.  Locate the completed Login page.
3.  Identify the Login route.
4.  Locate the existing Sign Up link.
5.  Identify existing color tokens.
6.  Identify reusable auth components.
7.  Identify the icon library.
8.  Identify the routing solution.
9.  Identify existing validation utilities.
10. Inspect responsive styling.

Only then implement Signup.

------------------------------------------------------------------------

# 22. Agent Implementation Order

Follow this exact order:

### Step 1

Create the Signup route.

### Step 2

Reuse the existing authentication layout/components.

### Step 3

Add:

``` text
Get Started
Create your account to begin your learning journey.
```

### Step 4

Add:

``` text
Name
Mobile No.
Password
```

### Step 5

Add password visibility toggle.

### Step 6

Add Register button.

### Step 7

Implement validation.

### Step 8

Implement mock registration if no backend exists.

### Step 9

Redirect successful registration to Login.

### Step 10

Test:

``` text
Login → Signup → Register → Login
```

### Step 11

Test responsive behavior.

### Step 12

Fix console errors and visual issues.

------------------------------------------------------------------------

# 23. Do Not Modify the Existing Login Page

The Login page is complete.

Only modify Login if strictly required to connect the existing Sign Up
navigation.

Do NOT:

-   Redesign Login
-   Change its colors
-   Change its typography
-   Change its fields
-   Change its logo
-   Remove its animation
-   Replace working components

------------------------------------------------------------------------

# 24. Do Not Add Extra Features

Do not add:

-   Email
-   Confirm password
-   OTP
-   SMS API
-   Google login
-   Apple login
-   Facebook login
-   Forgot password
-   Profile picture
-   Date of birth
-   Learning interests
-   AI onboarding
-   Educational feed
-   Dashboard
-   Notifications
-   Terms checkbox

These are outside the current task.

------------------------------------------------------------------------

# 25. Acceptance Criteria

## Navigation

-   [ ] Existing Login remains visually unchanged.
-   [ ] Sign Up is clickable.
-   [ ] Sign Up navigates to Registration.
-   [ ] Registration has a working route.
-   [ ] Browser back navigation works.
-   [ ] Successful registration returns to Login.

## Header

-   [ ] "Get Started" appears.
-   [ ] Subtitle appears exactly as specified.
-   [ ] Typography matches Login.

## Form

-   [ ] Name exists.
-   [ ] Mobile No. exists.
-   [ ] Password exists.
-   [ ] Password is masked by default.
-   [ ] Password visibility toggle works.
-   [ ] Register button exists.

## Validation

-   [ ] Empty name is rejected.
-   [ ] Invalid mobile number is rejected.
-   [ ] Empty password is rejected.
-   [ ] Valid data can be submitted.

## Visual

-   [ ] Same color palette as Login.
-   [ ] Same input styling.
-   [ ] Same button styling.
-   [ ] Same border/radius language.
-   [ ] Same typography.
-   [ ] Same background.
-   [ ] Responsive on mobile.
-   [ ] Responsive on desktop.
-   [ ] No horizontal overflow.

## Quality

-   [ ] No console errors.
-   [ ] No broken links.
-   [ ] No dead buttons.
-   [ ] Existing Login functionality remains intact.

------------------------------------------------------------------------

# 26. Final User Journey

``` text
USER OPENS STUDYUP
        ↓
LOGIN PAGE
        ↓
"New to this App? Sign Up"
        ↓
      CLICK
        ↓
REGISTRATION PAGE
        ↓
     Get Started
        ↓
Create your account to begin your learning journey.
        ↓
┌─────────────────────────┐
│ Name                    │
│                         │
│ Mobile No.              │
│                         │
│ Password            👁  │
│                         │
│       Register          │
└─────────────────────────┘
        ↓
     REGISTER
        ↓
    VALIDATION
        ↓
   SUCCESS / MOCK
        ↓
      LOGIN
```

------------------------------------------------------------------------

# 27. Definition of Done

The Registration page is finished when the user can:

1.  Open the completed Login page.
2.  Tap **Sign Up**.
3.  Reach the **Get Started** page.
4.  See exactly three required fields:
    -   Name
    -   Mobile No.
    -   Password
5.  Enter their details.
6.  Show/hide the password.
7.  Tap Register.
8.  Receive validation or success feedback.
9.  Return to Login after successful mock registration.

The page must visually belong to the same StudyUp application as the
existing Login page.

------------------------------------------------------------------------

# 28. Priority

Because this is a 2-day prototype:

## P0 --- Required

-   Signup route
-   Login → Signup navigation
-   Get Started header
-   Subtitle
-   Name
-   Mobile No.
-   Password
-   Password visibility toggle
-   Register button
-   Basic validation
-   Register → Login flow

## P1 --- Visual polish

-   Exact Login palette reuse
-   Responsive layout
-   Smooth navigation transition
-   Input focus states
-   Button hover/active states
-   Loading state

## P2 --- Optional

-   Registration success animation
-   Additional micro-interactions

If time is limited, complete **all P0** before working on P1/P2.
