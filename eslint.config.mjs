import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextCoreWebVitals,
  {
    // Added in eslint-plugin-react-hooks v7 (bundled with next 16). Enabling
    // them flags ~20 existing components; keep the next 15 baseline until
    // those are refactored.
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/immutability": "off",
    },
  },
];

export default config;
