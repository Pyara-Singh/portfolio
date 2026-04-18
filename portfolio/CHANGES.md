# Framer Motion Improvements

## What was added/improved

### Header.tsx
- Slides down from top on page load (`y: -80 → 0`)
- Logo fades in from left
- Each nav link staggers in one by one from above

### home.tsx
- Profile image fades in from the right
- "Hi! I'm" and name animate in from the left with stagger
- Gradient divider has a scale-from-left reveal
- Subtitle has sliding left animation
- Tag pills stagger in with scale pop, hover lifts and glows red
- Info cards stagger in from below, hover lifts up

### AboutMe.tsx
- Section title scales up + fades in on scroll (replaces manual IntersectionObserver)

### AboutMeText.tsx
- Left photo panel slides in from the left on scroll
- "Who am I?" heading slides in from the right
- Each paragraph fades up in sequence
- "⚡ Seeking opportunities" line has a subtle infinite horizontal pulse

### Hobby.tsx
- Section title slides in from left
- Hobby cards stagger in from below, hover scales up via Framer Motion
- Icons have a spring rotation on hover

### SkillsBars.tsx
- Cards fade up into view as you scroll
- **Progress bars animate from 0% to their actual value when scrolled into view** (biggest visual upgrade)
- Each skill item staggered fade-in

### resume.tsx
- Title slides down from above
- Download button scales in, glows purple on hover, press effect on click
- Card fades up from below
- Contact info items stagger in from left

### Floating.tsx
- Social panel slides in from right after 1.2s delay
- Each icon staggers in
- Icons spring-scale on hover, have tap press effect

## No design changes
All colours, layouts, fonts, spacing, and CSS were kept exactly the same.
