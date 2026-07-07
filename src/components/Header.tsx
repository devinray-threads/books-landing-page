/**
 * Site header with title and tagline.
 */
export default function Header() {
  return (
    <header className="border-b border-white/10 bg-surface/50 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-8 text-center sm:py-10">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          My Favorite Books
        </h1>
        <p className="max-w-md text-sm text-muted sm:text-base">
          Stories that shaped my perspective and kept me turning pages late into the night.
        </p>
      </div>
    </header>
  );
}
