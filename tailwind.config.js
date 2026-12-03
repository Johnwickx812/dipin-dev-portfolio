/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pitch-void': '#07090c',
        'stadium-charcoal': '#0e1217',
        'tunnel-card': '#131820',
        'turf-line': '#212833',
        'chalk': '#f3f4ef',
        'muted-chalk': '#8f98a3',
        'floodlight': '#c8f169',
        'turf-emerald': '#2ea043',
        'tactical-amber': '#e5a93c',
        // Legacy aliases preserved for compatibility
        'navy': '#07090c',
        'light-navy': '#131820',
        'lightest-navy': '#212833',
        'slate': '#8f98a3',
        'light-slate': '#f3f4ef',
        'accent': '#c8f169',
        'ok': '#2ea043',
      },
      fontFamily: {
        'display': ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        'sans': ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        'mono': ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        'editorial': '-0.03em',
        'match': '0.18em',
      },
    },
  },
  plugins: [],
};
