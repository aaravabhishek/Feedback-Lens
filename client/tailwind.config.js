/** Preflight is off so Tailwind doesn't fight Bootstrap's reboot styles. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        ink: "#14202B",
        paper: "#F3F5F7",
        signal: "#2457F5",
        pos: "#1F8A5B",
        neg: "#C8382E",
        neu: "#6B7785",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        body: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
    },
  },
};
