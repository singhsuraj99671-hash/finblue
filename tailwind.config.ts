import type { Config } from 'tailwindcss';

// FinBlue design tokens.
// Palette named + justified (see README "Design system"):
//   paper   #FAFAF8  base background, warm off-white paper stock
//   ink     #14171C  primary text, near-black (not pure #000)
//   steel   #5B6472  secondary text / muted labels
//   line    #E4E1DA  hairline borders, dividers, table rules
//   signal  #1F6F5C  primary accent — deep ledger-green, used sparingly
//   signalTint #E8F0EC  tint background for signal accents
//   amber   #9C6B1F  caution / difficulty accent
//   rose    #9A3B3B  decrease / negative-delta accent
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        ink: '#14171C',
        steel: '#5B6472',
        line: '#E4E1DA',
        signal: '#1F6F5C',
        signalTint: '#E8F0EC',
        // Darkened from the original #9C6B1F (4.43:1 on paper -- failed WCAG AA
        // for normal text) to meet 4.5:1 on both paper and amberTint per the
        // production accessibility audit.
        amber: '#875A12',
        amberTint: '#F4ECDD',
        rose: '#9A3B3B',
        roseTint: '#F5E9E9',
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-data)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'display-lg': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        'display-sm': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '3px',
        md: '4px',
        lg: '6px',
      },
      maxWidth: {
        prose: '68ch',
        content: '1180px',
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '68ch',
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
