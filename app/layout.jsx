// The website's pages are hand-built HTML files in /public (see README.md).
// Next.js only supplies the build step and the 404 page, so this layout stays minimal.
export const metadata = {
  title: "Page not found | TravelVista Ltd",
  robots: { index: false, follow: true },
  icons: { icon: "/assets/favicon.png", apple: "/assets/apple-touch-icon.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#08101D", color: "#F4F1EA", fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
