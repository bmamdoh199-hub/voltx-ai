import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.lovable.bf3b8d3b32d046d7ae266d6217203405",
  appName: "WattWise",
  webDir: "dist",
  server: {
    url: "https://bf3b8d3b-32d0-46d7-ae26-6d6217203405.lovableproject.com?forceHideBadge=true",
    cleartext: true,
  },
  android: {
    backgroundColor: "#0a0a0a",
  },
  ios: {
    backgroundColor: "#0a0a0a",
  },
};

export default config;
