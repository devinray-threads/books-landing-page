import Header from "@/components/Header";
import Hero from "@/components/Hero";
import BookGrid from "@/components/BookGrid";
import Footer from "@/components/Footer";

/**
 * Main landing page — a static one-page site showcasing favorite books.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <BookGrid />
      </main>
      <Footer />
    </div>
  );
}
