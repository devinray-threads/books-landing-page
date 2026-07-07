import Image from "next/image";
import type { Book } from "@/data/books";

interface BookCardProps {
  book: Book;
}

/**
 * Individual book card displaying cover image, title, author, and description.
 */
export default function BookCard({ book }: BookCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5">
      {/* Book cover image */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-white/5">
        <Image
          src={book.imageUrl}
          alt={`Cover of ${book.title}`}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Book details */}
      <div className="flex flex-1 flex-col gap-2 p-6">
        <h3 className="text-lg font-semibold text-white sm:text-xl">
          {book.title}
        </h3>
        <p className="text-sm font-medium text-accent">by {book.author}</p>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">
          {book.description}
        </p>
      </div>
    </article>
  );
}
