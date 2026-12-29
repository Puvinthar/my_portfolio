import localFont from "next/font/local";

const sans = localFont({
  src: [
    { path: "./studio-fonts/regular.ttf", weight: "400" },
    { path: "./studio-fonts/semibold.ttf", weight: "600" },
    { path: "./studio-fonts/bold.ttf", weight: "800" },
  ],
  variable: "--studio-sans",
  display: "swap",
});

const serif = localFont({
  src: "./studio-fonts/italic.ttf",
  style: "italic",
  weight: "400",
  variable: "--studio-serif",
  display: "swap",
});

export const fontVariables = `${sans.variable} ${serif.variable}`;
