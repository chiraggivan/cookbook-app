const { getDefaultConfig } = require("expo/metro-config");
const { withNativewind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativewind(config, {
  inlineVariables: {
    exclude: [
      "--color-text",
      "--color-background",
      "--color-background-element",
      "--color-background-selected",
      "--color-text-secondary",
    ],
  },
});
