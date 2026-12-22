import { USER } from "@/features/profile/data/user";
import type { NavItem } from "@/types/nav";

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.APP_URL || "http://localhost:1408",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

export const MAIN_NAV: NavItem[] = [
  {
    title: "Portfolio",
    href: "/",
  },
  {
    title: "Blog",
    href: "/blog",
  },
];

export const GITHUB_USERNAME = "Nikhil1m4";
export const SOURCE_CODE_GITHUB_REPO = "Nikhil1m4/Nikhil-Mathuriya";
export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/Nikhil1m4/Nikhil-Mathuriya";

export const UTM_PARAMS = {
  utm_source: "nikhil_portfolio",
  utm_medium: "portfolio_website",
  utm_campaign: "referral",
};
