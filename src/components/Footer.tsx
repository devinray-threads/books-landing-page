/**
 * Simple site footer with copyright and a short note.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-surface/30 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 text-center text-sm text-muted">
        <p>Made with love for great stories.</p>
        <p>&copy; {year} My Favorite Books. All rights reserved.</p>
      </div>
    </footer>
  );
}
