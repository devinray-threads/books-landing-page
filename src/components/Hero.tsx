/**
 * Hero section with a welcoming message and call-to-action scroll link.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-16 sm:py-24">
      {/* Decorative gradient background */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
          Welcome
        </p>
        <h2 className="mb-6 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
          Discover the books that changed how I see the world
        </h2>
        <p className="mb-10 text-base leading-relaxed text-muted sm:text-lg">
          Whether you&apos;re looking for your next great read or just curious about
          what&apos;s on my shelf, here are three books I recommend to everyone.
        </p>
        <a
          href="#books"
          className="inline-block rounded-full bg-accent px-8 py-3 text-sm font-semibold text-background transition hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background"
        >
          Browse the collection
        </a>
      </div>
    </section>
  );
}
