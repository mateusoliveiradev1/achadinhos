// ─────────────────────────────────────────────────────────
// Vitrio Design Tokens
// ─────────────────────────────────────────────────────────
// Visual direction: editorial + e-commerce
// Palette: warm slate neutrals + refined indigo accent
// Philosophy: clarity, trust, maturity, no visual noise
// ─────────────────────────────────────────────────────────

export const colors = {
    // Brand accent — refined indigo (not generic blue)
    brand: {
        50: '#eef2ff',
        100: '#e0e7ff',
        200: '#c7d2fe',
        300: '#a5b4fc',
        400: '#818cf8',
        500: '#6366f1', // Primary
        600: '#4f46e5',
        700: '#4338ca',
        800: '#3730a3',
        900: '#312e81',
        950: '#1e1b4b',
    },

    // Warm neutrals — warmer than pure gray, editorial feel
    neutral: {
        0: '#ffffff',
        25: '#fcfcfd',
        50: '#fafaf9',
        100: '#f5f5f4',
        200: '#e7e5e4',
        300: '#d6d3d1',
        400: '#a8a29e',
        500: '#78716c',
        600: '#57534e',
        700: '#44403c',
        800: '#292524',
        900: '#1c1917',
        950: '#0c0a09',
    },

    // Semantic
    success: { light: '#ecfdf5', base: '#10b981', dark: '#065f46' },
    warning: { light: '#fffbeb', base: '#f59e0b', dark: '#92400e' },
    error: { light: '#fef2f2', base: '#ef4444', dark: '#991b1b' },
    info: { light: '#eff6ff', base: '#3b82f6', dark: '#1e40af' },

    // Price highlights
    price: {
        current: '#1c1917',
        original: '#a8a29e',
        discount: '#059669',
        discountBg: '#ecfdf5',
    },
} as const

export const typography = {
    fontFamily: {
        sans: '"Inter", "Helvetica Neue", Arial, sans-serif',
        serif: '"Source Serif 4", Georgia, "Times New Roman", serif',
        mono: '"JetBrains Mono", "Fira Code", monospace',
    },
    fontSize: {
        xs: '0.75rem',    // 12px
        sm: '0.8125rem',  // 13px
        base: '0.875rem', // 14px
        md: '1rem',       // 16px
        lg: '1.125rem',   // 18px
        xl: '1.25rem',    // 20px
        '2xl': '1.5rem',  // 24px
        '3xl': '1.875rem',// 30px
        '4xl': '2.25rem', // 36px
        '5xl': '3rem',    // 48px
    },
    fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
    },
    lineHeight: {
        tight: '1.2',
        snug: '1.375',
        normal: '1.5',
        relaxed: '1.625',
    },
} as const

export const spacing = {
    px: '1px',
    0: '0',
    0.5: '0.125rem', // 2px
    1: '0.25rem',    // 4px — base unit
    1.5: '0.375rem', // 6px
    2: '0.5rem',     // 8px
    2.5: '0.625rem', // 10px
    3: '0.75rem',    // 12px
    4: '1rem',       // 16px
    5: '1.25rem',    // 20px
    6: '1.5rem',     // 24px
    8: '2rem',       // 32px
    10: '2.5rem',    // 40px
    12: '3rem',      // 48px
    16: '4rem',      // 64px
    20: '5rem',      // 80px
    24: '6rem',      // 96px
} as const

export const radius = {
    none: '0',
    sm: '0.25rem',   // 4px
    base: '0.375rem',// 6px — default
    md: '0.5rem',    // 8px — cards
    lg: '0.75rem',   // 12px — modals, popovers
    xl: '1rem',      // 16px
    full: '9999px',  // pills
} as const

export const shadows = {
    none: 'none',
    xs: '0 1px 2px 0 rgb(0 0 0 / 0.03)',
    sm: '0 1px 3px 0 rgb(0 0 0 / 0.06), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.08), 0 8px 10px -6px rgb(0 0 0 / 0.04)',
    card: '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
    'card-hover': '0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.04)',
} as const

export const transitions = {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    base: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
    spring: '500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const

export const breakpoints = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1440px',
} as const

export const zIndex = {
    hide: -1,
    base: 0,
    dropdown: 10,
    sticky: 20,
    overlay: 30,
    modal: 40,
    popover: 50,
    toast: 60,
} as const
