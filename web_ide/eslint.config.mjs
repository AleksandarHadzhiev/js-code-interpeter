import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
    {
        files: ["**/*.{js,mjs,cjs}"],
        plugins: { js },
        extends: ["js/recommended"],
        languageOptions: { globals: globals.browser },
        ignores: [
            "./tests/**/*.js", "./playwright.config.js",
            "playwright-report/**/*.js",
            "./web_ide/example/",
            "./web_ide/prototypes/"
        ]
    }
]);
