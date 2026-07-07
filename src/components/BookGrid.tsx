import BookCard from "@/components/BookCard";
import { books } from "@/data/books";

/**
 * Grid section displaying all featured book cards.
 */
export default function BookGrid() {
  return (
    <section id="books" className="px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
            Featured Reads
          </h2>
          <p className="text-muted">
            Three books I keep coming back to — and think you will too.
          </p>
        </div>

        {/* Responsive card grid: 1 col mobile, 2 col tablet, 3 col desktop */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </section>
  );
}
