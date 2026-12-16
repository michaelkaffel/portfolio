/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          page: 'var(--bg-page)',
          alt: 'var(--bg-alt)',
          card: 'var(--bg-card)',
          hover: 'var(--bg-hover)',
        },
        line: {
          DEFAULT: 'var(--line)',
          subtle: 'var(--line-subtle)',
        },
        ink: {
          heading: 'var(--ink-heading)',
          body: 'var(--ink-body)',
          muted: 'var(--ink-muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          soft: 'var(--accent-soft)',
        },
        link: {
          DEFAULT: 'var(--link)',
          hover: 'var(--link-hover)',
        },
        success: 'var(--success)',
        error: 'var(--error)',
        forest: {
          deep: 'var(--forest-deep)',
        },
        'on-image': {
          DEFAULT: 'var(--on-image)',
          soft: 'var(--on-image-soft)',
          accent: 'var(--on-image-accent)',
        },
      }
    },
  },
  plugins: [],
}
