/* Tailwind Play CDN 共享配置 —— 在 cdn.tailwindcss.com 之后引入 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ecfeff",
          100: "#cffafe",
          200: "#a5f3fc",
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
        },
        ink: {
          950: "#060a14",
          900: "#0b1120",
          850: "#0f172a",
          800: "#1e293b",
        },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      maxWidth: { '8xl': '88rem' },
    },
  },
};
