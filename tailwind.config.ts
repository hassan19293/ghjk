import type { Config } from 'tailwindcss'
import { colors } from './lib/design-tokens/colors'
import { space, section, grid, radius } from './lib/design-tokens/spacing'
import { typeScale, lineHeight, letterSpacing } from './lib/design-tokens/typography'
import { duration, easing } from './lib/design-tokens/motion'

const config: Config = {
  darkMode: 'class', // the site IS dark; class kept only for a future light "print/contact-card" surface
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.{ts,tsx}'],
  theme: {
    // Fully replacing (not extending) screens/colors keeps the palette closed —
    // a component literally cannot reach for an off-brand Tailwind default like `bg-red-500`.
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      background: colors.background,
      brand: colors.brand,
      text: colors.text,
      border: colors.border,
      state: colors.state,
    },
    fontFamily: {
      display: ['var(--font-display)', 'Georgia', 'serif'],
      body: ['var(--font-body)', 'Helvetica', 'Arial', 'sans-serif'],
      mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
    },
    fontSize: {
      display1: [typeScale.display1, { lineHeight: String(lineHeight.display), letterSpacing: letterSpacing.display }],
      display2: [typeScale.display2, { lineHeight: String(lineHeight.display), letterSpacing: letterSpacing.display }],
      display3: [typeScale.display3, { lineHeight: String(lineHeight.heading), letterSpacing: letterSpacing.display }],
      'body-lg': [typeScale.bodyLg, { lineHeight: String(lineHeight.body) }],
      'body-md': [typeScale.bodyMd, { lineHeight: String(lineHeight.body) }],
      'body-sm': [typeScale.bodySm, { lineHeight: String(lineHeight.tight) }],
      eyebrow: [typeScale.eyebrow, { lineHeight: String(lineHeight.tight), letterSpacing: letterSpacing.eyebrow }],
    },
    spacing: space,
    borderRadius: radius,
    maxWidth: {
      full: '100%',
      site: grid.maxWidth,
      content: grid.contentMaxWidth,
    },
    extend: {
      transitionTimingFunction: {
        signature: `cubic-bezier(${easing.signature.join(',')})`,
        mechanical: `cubic-bezier(${easing.mechanical.join(',')})`,
      },
      transitionDuration: {
        micro: `${duration.micro * 1000}ms`,
        fast: `${duration.fast * 1000}ms`,
        base: `${duration.base * 1000}ms`,
        slow: `${duration.slow * 1000}ms`,
        cinematic: `${duration.cinematic * 1000}ms`,
      },
      padding: {
        section: section.paddingY,
        'section-compact': section.paddingYCompact,
      },
      gridTemplateColumns: {
        12: `repeat(${grid.columns}, minmax(0, 1fr))`,
      },
      backgroundImage: {
        'gradient-ember-fire': colors.gradient.emberFire,
        'gradient-scrim': colors.gradient.scrimBottom,
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
