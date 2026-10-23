# ZEK Authentication & Onboarding Styles

Styles for user authentication, registration, onboarding wizard, and session exit flows, backing [`src/pages/AuthPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/AuthPage.tsx), [`src/pages/OnboardingDashboard.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/OnboardingDashboard.tsx), and [`src/pages/SignedOutPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/SignedOutPage.tsx).

## File Catalog

### 1. `auth.css`
- **Pages:** `/auth`, `/signed-out`
- **Key Classes:**
  - `.auth-page`: Split-screen layout (promotional editorial visual on left, interactive form on right)
  - `.auth-visual`: Hero background with glass property preview cards and architectural photo credits
  - `.auth-form-card`: Responsive card with tab switcher (Sign In vs Create Account)
  - `.auth-field`: Styled text/password inputs with validation feedback and label animations
  - `.auth-submit-btn`: Full-width primary submission button
  - `.auth-agent-redirect`: Discrete routing link directing licensed staff to `/agent-portal`

### 2. `onboarding.css`
- **Page:** `/onboarding`
- **Key Classes:**
  - `.onboarding-shell`: Centered multi-step form wizard
  - `.onboarding-steps`: Step indicator tracker (Profile Setup, Investment Goals, Akure Zone Preferences, Completion)
  - `.onboarding-card`: Step card with progress bars, radio selection tiles, and smooth transition states

## Associated Components
- [`src/pages/AuthPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/AuthPage.tsx)
- [`src/pages/OnboardingDashboard.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/OnboardingDashboard.tsx)
- [`src/pages/SignedOutPage.tsx`](file:///c:/Users/GOC/Downloads/real/src/pages/SignedOutPage.tsx)
- [`src/components/auth/AuthForm.tsx`](file:///c:/Users/GOC/Downloads/real/src/components/auth/AuthForm.tsx)
