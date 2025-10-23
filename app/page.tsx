"use client";
import Navbar from "./components/Navebar";

export default function Home() {
  return (
    <main>
      <Navbar />
      <main className="p-20">
        <h1 className="text-4xl font-bold mb-4">Welcome to the Home Page</h1>
        <p className="text-lg leading-relaxed">
          The <strong>Next.js Router</strong> allows you to move between pages in your
          app easily using file-based routing. Each folder in the <code>app/</code>
          directory becomes a route automatically.
        </p>
      </main>
    </main>

  );
}
