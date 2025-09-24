import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Health & Fitness Hub",
  description: "Workouts, Nutrition and Wellness for a Better Life",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Poppins, sans-serif",
          background: "#f8f9fa",
          color: "#2d3436",
        }}
      >
        {/* Navbar */}
        <header
          style={{
            background: "linear-gradient(90deg,#ff6b6b,#ff9f43)",
            padding: "20px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          }}
        >
          <nav
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "35px",
              fontWeight: "600",
              fontSize: "18px",
              color: "white",
            }}
          >
            <Link href="/">Home</Link>
            <Link href="/workouts">Workouts</Link>
            <Link href="/nutrition">Nutrition</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <main>{children}</main>

        {/* Footer */}
        <footer
          style={{
            background: "#2d3436",
            color: "white",
            padding: "20px",
            textAlign: "center",
            marginTop: "60px",
          }}
        >
          💪 Health & Fitness Hub © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
