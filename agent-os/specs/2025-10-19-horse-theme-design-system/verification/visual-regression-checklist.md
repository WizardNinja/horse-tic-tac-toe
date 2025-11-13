# Visual Regression Checklist - Horse Theme Design System

## Purpose
This checklist provides a structured approach for manually verifying visual elements of the horse theme design system across different browsers and viewports. Use this to catch visual regressions that automated tests may miss.

## Test Environment Setup
- **Browsers to test:** Chrome, Firefox, Safari, Edge (latest versions)
- **Viewports to test:**
  - Mobile: 320px, 375px, 414px, 768px
  - Tablet: 769px, 1024px
  - Desktop: 1280px, 1440px, 1920px

## Visual Elements Checklist

### SVG Horse Icons
- [ ] Horse head icon (chestnut #A0522D) displays correctly for Rider 1
  - [ ] Icon is clearly visible and recognizable
  - [ ] Chestnut color (#A0522D) is applied correctly
  - [ ] Icon scales proportionally in cell (60-70% of cell size)
  - [ ] viewBox maintains aspect ratio (0 0 134.935 134.935)

- [ ] Full horse icon (palomino #DAA520) displays correctly for Rider 2
  - [ ] Icon is clearly visible and recognizable
  - [ ] Palomino color (#DAA520) is applied correctly
  - [ ] Icon scales proportionally in cell (60-70% of cell size)
  - [ ] viewBox maintains aspect ratio (0 0 585.07 585.07)

- [ ] Icons remain visible and properly colored on winning cells with gold background (#FFD700)
- [ ] SVG icons do not distort or pixelate at any viewport size
- [ ] Minimum icon size is readable on smallest mobile screens (320px width)

### Pastoral Background
- [ ] Sky-to-grass gradient visible and displays smoothly
  - [ ] Sky blue light (#B0E0E6) at top
  - [ ] Sky blue (#87CEEB) in upper middle
  - [ ] Pasture green dark (#689F38) in lower middle
  - [ ] Pasture green (#7CB342) at bottom

- [ ] Background does not interfere with game board contrast
- [ ] Background is non-distracting and enhances theme
- [ ] Background scales properly at all viewport sizes
- [ ] No visual artifacts or banding in gradient
- [ ] Fixed attachment creates subtle parallax effect (desktop only)

### Wood Fence Grid Styling
- [ ] Grid gaps appear as rustic wood fence boards
- [ ] Wood fence gradient shows dimensional effect
  - [ ] Fence wood light (#8B7355) visible
  - [ ] Fence wood dark (#5D4E37) visible

- [ ] Box shadow creates depth and wood texture appearance
- [ ] 3px border with fence wood dark color (#5D4E37) frames the board
- [ ] Cell boundaries remain clear and usable
- [ ] Fence styling maintains clarity on mobile (4% gap)
- [ ] Fence styling maintains clarity on desktop (5% gap)

### Western Typography
- [ ] "Rye" font loads and displays correctly on h1 "Horse Tic-Tac-Toe"
  - [ ] Font is decorative and western-style
  - [ ] 2.5rem size on desktop, 2rem on mobile
  - [ ] White text with shadow for readability

- [ ] "Rye" font applies to turn indicator
  - [ ] "Rider 1's Turn" and "Rider 2's Turn" display correctly
  - [ ] 1.5rem size on desktop, 1.25rem on mobile
  - [ ] Text remains readable with text shadow

- [ ] "Rye" font applies to "New Game" button
  - [ ] Font is bold and legible
  - [ ] 1.125rem size on desktop, 1rem on mobile

- [ ] Fallback fonts work if "Rye" fails to load (Georgia, Times New Roman, serif)

### Rider Terminology
- [ ] Turn indicator shows "Rider 1's Turn" initially
- [ ] Turn indicator switches to "Rider 2's Turn" after first move
- [ ] Win messages display "Rider 1 Wins!" or "Rider 2 Wins!" correctly
- [ ] "It's a Draw!" message displays correctly
- [ ] ARIA labels announce "Rider 1" and "Rider 2" (test with screen reader)

### Winning Cell Animation
- [ ] Gold highlight (#FFD700) appears on winning cells
- [ ] Pulse animation transitions from grass green to gold smoothly
- [ ] Animation completes in 1 second
- [ ] Horse icons remain visible on gold background
- [ ] Sufficient contrast between horse icons and gold background
- [ ] Animation does not cause layout shift or flicker

### New Game Button
- [ ] Button displays with western aesthetic
- [ ] Grass green background (#7CB342)
- [ ] Wood fence border (3px solid #5D4E37)
- [ ] Box shadow creates subtle wood texture
- [ ] Hover state darkens background
- [ ] Focus state shows gold outline (#FFD700)
- [ ] Active state shows pressed appearance
- [ ] Button is 44px minimum height on mobile
- [ ] Text shadow provides depth

## Responsive Design Verification

### Mobile (320px - 768px)
- [ ] All elements stack properly
- [ ] Touch targets are minimum 44x44px
- [ ] SVG icons scale down but remain readable
- [ ] Fence grid gap is 4%
- [ ] Typography sizes adjust appropriately
- [ ] Background gradient covers full screen
- [ ] No horizontal scrolling

### Tablet (769px - 1024px)
- [ ] Layout transitions smoothly from mobile
- [ ] Game board max-width is 500px
- [ ] All theme elements maintain proportions
- [ ] Fence grid gap is 5%
- [ ] Typography is clear and readable

### Desktop (1025px+)
- [ ] Game board max-width is 600px
- [ ] All theme elements display at optimal sizes
- [ ] Typography is 2.5rem on h1, 1.5rem on turn indicator
- [ ] Fixed background creates parallax effect
- [ ] Generous spacing around game board

## Cross-Browser Visual Consistency

### Chrome (Latest)
- [ ] SVG icons render cleanly
- [ ] "Rye" font loads properly
- [ ] Gradient background displays smoothly
- [ ] Wood fence texture appears as intended
- [ ] Animations run smoothly

### Firefox (Latest)
- [ ] SVG icons render identically to Chrome
- [ ] "Rye" font loads properly
- [ ] Gradient background displays smoothly
- [ ] Wood fence texture appears as intended
- [ ] Animations run smoothly

### Safari (Latest)
- [ ] SVG icons render identically to Chrome/Firefox
- [ ] "Rye" font loads properly
- [ ] Gradient background displays smoothly
- [ ] Wood fence texture appears as intended
- [ ] Animations run smoothly
- [ ] Note: Safari may render gradients slightly differently

### Edge (Latest)
- [ ] SVG icons render identically to Chrome/Firefox
- [ ] "Rye" font loads properly
- [ ] Gradient background displays smoothly
- [ ] Wood fence texture appears as intended
- [ ] Animations run smoothly

## Accessibility Visual Checks

### Focus Indicators
- [ ] Gold outline (3px solid #FFD700) appears on focused cells
- [ ] Focus indicator has -3px offset for visibility inside cell
- [ ] Focus indicator changes to orange (#FFA500) on hover
- [ ] Gold outline (3px solid #FFD700) appears on focused button
- [ ] Focus indicators are clearly visible against all backgrounds

### Color Contrast
- [ ] Chestnut horse (#A0522D) on dirt brown background: sufficient contrast
- [ ] Palomino horse (#DAA520) on dirt brown background: sufficient contrast
- [ ] Chestnut horse (#A0522D) on grass green background: sufficient contrast
- [ ] Palomino horse (#DAA520) on grass green background: sufficient contrast
- [ ] Chestnut/Palomino horses on gold background (#FFD700): sufficient contrast
- [ ] White text on all backgrounds: sufficient contrast (4.5:1 minimum)
- [ ] Turn indicator white text with shadow: readable against pastoral background

### Screen Reader Testing
- [ ] ARIA labels announce "Rider 1" and "Rider 2" correctly
- [ ] Turn indicator ARIA live region announces state changes
- [ ] Cell ARIA labels include "Rider" terminology
- [ ] All interactive elements have descriptive labels

## Known Browser-Specific Differences

### Documented Rendering Variations
- **Safari gradient rendering:** May show slightly different color interpolation in background gradient
- **Font loading timing:** Different browsers may load "Rye" font at different speeds; fallback should appear first
- **SVG anti-aliasing:** Minor differences in edge smoothness across browsers (expected and acceptable)
- **Box shadow rendering:** Subtle variations in shadow blur and spread (expected and acceptable)

### Responsive Layout Issues
- **None identified** - Layout remains consistent across tested viewports and browsers

## Test Results Template

Date Tested: ________________
Tester Name: ________________
Browser/Version: ________________
Viewport Size: ________________

Issues Found:
1. ________________________________________________
2. ________________________________________________
3. ________________________________________________

Notes:
________________________________________________________
________________________________________________________
________________________________________________________

## Regression Testing Cadence

- **Before each release:** Run full checklist on all browsers and viewports
- **After dependency updates:** Run focused checks on SVG rendering and font loading
- **After theme modifications:** Run full checklist
- **Quarterly:** Comprehensive cross-browser and cross-device testing

## References
- Spec: `agent-os/specs/2025-10-19-horse-theme-design-system/spec.md`
- Color Variables: `src/assets/styles/variables.styl`
- Component Tests: `src/components/__tests__/DesignSystem.spec.js`
- Integration Tests: `src/components/__tests__/HorseThemeIntegration.spec.js`
