export default function EmptyState() {
  return (
    <div className="flex flex-1 items-center justify-center p-8">
      <div className="deco-frame max-w-sm bg-parchment-50 px-10 py-10 text-center dark:bg-ink-900">
        <p className="font-display text-2xl tracking-wider text-brass-700 uppercase dark:text-brass-300">
          Select or create a new note
        </p>
        <div className="deco-divider my-4" aria-hidden="true" />
        <p className="font-serif text-lg text-ink-600 italic dark:text-parchment-300/70">
          The Patrons are looking forward to your notes.
        </p>
      </div>
    </div>
  )
}
