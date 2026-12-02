import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // 리퀴드 글라스(shadcn 레지스트리에서 받은 외부 코드). 원본 그대로 써야 해서 고치지 않고 린트에서 뺀다
    "src/components/liquid-glass/**",
  ]),
]);

export default eslintConfig;
