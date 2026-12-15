import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    // New in eslint-plugin-react-hooks v7. Existing code predates these rules;
    // keep them visible as warnings until the affected effects are refactored.
    rules: {
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
    },
  },
  {
    ignores: ["out/**", ".next/**", "node_modules/**", "next-env.d.ts"],
  },
];

export default eslintConfig;
