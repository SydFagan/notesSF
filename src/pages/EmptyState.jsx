export default function EmptyState() {
  return (
    <div className="center-panel">
      <div className="deco-frame card">
        <p className="font-display text-2xl tracking-wider text-brass-700 uppercase dark:text-brass-300">
          Select a note or create a new one
        </p>
        <div className="deco-divider my-4" />
        <p className="font-serif text-lg italic opacity-70">The patrons are looking forward to your notes.</p>
      </div>
    </div>
  )
}

// Shown at "/" (the index route) when no note is open.
