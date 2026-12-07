import { useState } from 'react'
import { useNotes } from '../context/NotesContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

// Settings: theme buttons (read/write ThemeContext) and "Delete all notes".
// Deleting all takes two clicks: the first only sets confirming to true,
// which swaps in a Yes/Cancel prompt; only "Yes" deletes.

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { notes, deleteAllNotes } = useNotes()
  const [confirming, setConfirming] = useState(false)

  return (
    <div className="mx-auto w-full max-w-xl space-y-10 overflow-y-auto px-6 py-10">
      <h1 className="text-center font-display text-4xl tracking-wider text-brass-700 uppercase dark:text-brass-300">
        Settings
      </h1>

      <section className="space-y-3">
        <h2 className="font-display text-xl uppercase">Theme</h2>
        <div className="flex gap-2">
          {['light', 'dark'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTheme(t)}
              className={'flex-1 ' + (theme === t ? 'btn-brass' : 'btn-outline')}
            >
              {t === 'light' ? 'Parchment (light)' : 'Midnight (dark)'}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-3 border border-blood-400/60 p-5">
        <h2 className="font-display text-xl text-blood-600 uppercase dark:text-blood-300">Burn the archive</h2>
        <p className="font-serif text-lg italic">
          You have {notes.length} notes. Deleted notes can't be recovered.
        </p>

        {confirming ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold">Delete all {notes.length} notes?</span>
            <button
              type="button"
              onClick={() => {
                deleteAllNotes()
                setConfirming(false)
              }}
              className="btn-danger"
            >
              Yes, burn them
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="btn-outline">
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} disabled={notes.length === 0} className="btn-danger">
            Delete all notes
          </button>
        )}
      </section>
    </div>
  )
}
