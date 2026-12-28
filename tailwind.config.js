/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cream: '#F4F1E8',        // page background — warm off-white
                surface: '#FFFEFA',      // card / surface white
                ink: '#1F2937',          // primary text
                subtle: '#64748B',       // secondary text
                brand: '#2563EB',        // main blue accent
                'brand-deep': '#1D4ED8', // deep blue (hover / emphasis)
                'brand-soft': '#E7EFFA', // light blue surface
                line: '#253247',         // dark navy borders
                'cream-deep': '#EAE6DC', // muted surface
            },
            fontFamily: {
                sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
                mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            boxShadow: {
                // Soft neo-brutalist hard-offset shadows (used sparingly)
                'nb-sm': '2px 2px 0 0 #253247',
                nb: '3px 3px 0 0 #253247',
                'nb-lg': '4px 4px 0 0 #253247',
            },
            maxWidth: {
                content: '1120px',
            },
        },
    },
    plugins: [],
}
