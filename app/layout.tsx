import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt Context Window Saver – Compress Prompts to Fit Context Windows",
  description: "Automatically compress long prompts by removing redundancy while preserving meaning and performance. Built for AI developers and prompt engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cd1f7982-dad9-4b5b-a89e-2c7411243119"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
