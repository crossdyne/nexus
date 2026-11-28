import nx from "@nx/eslint-plugin";
import baseConfig from "../../eslint.config.mjs";

const eslintConfig = [
    ...nx.configs["flat/angular"],
    ...nx.configs["flat/angular-template"],
    ...baseConfig,
    {
        files: [
            "**/*.ts"
        ],
        rules: {
            "@angular-eslint/directive-selector": [
                "error",
                {
                    type: "attribute",
                    prefix: "web",
                    style: "camelCase"
                }
            ],
            "@angular-eslint/component-selector": "off"
        }
    },
    {
        files: [
            "**/*.html"
        ],
        // Override or add rules here
        rules: {}
    }
];

export default eslintConfig;
