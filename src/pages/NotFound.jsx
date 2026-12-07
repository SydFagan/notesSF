import { Link } from 'react-router-dom'

// Catch-all page for any URL that doesn't match a route.

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center p-8">
      <div className="deco-frame max-w-sm bg-parchment-50 px-10 py-10 text-center dark:bg-ink-900">
        <h2 className="font-display text-6xl tracking-wider text-brass-700 dark:text-brass-300">
          404
        </h2>
        <p className="mt-3 font-serif text-lg text-ink-600 italic dark:text-parchment-300/70">
          You've wandered down an alley that doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block border border-brass-600 bg-brass-400 px-5 py-2 text-sm font-semibold tracking-[0.2em] text-ink-950 uppercase hover:bg-brass-300"
        >
          Back to notes
        </Link>
      </div>
    </div>
  )
}
