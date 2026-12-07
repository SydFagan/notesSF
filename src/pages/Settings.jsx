import { useState } from 'react'
import { useNotes } from '../context/NotesContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

function SectionTitle({ children, className = '' }) {
  return (
    <h2
      className={
        'font-display text-xl tracking-wider uppercase ' + className
      }
    >
      {children}
    </h2>
  )
}

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { notes, deleteAllNotes } = useNotes()
  const [confirming, setConfirming] = useState(false)

  function handleDeleteAll() {
    deleteAllNotes()
    setConfirming(false)
  }

  const optionClass = (value) =>
    'flex-1 px-4 py-3 text-sm tracking-[0.2em] uppercase transition ' +
    (theme === value
      ? 'bg-brass-400 text-ink-950 font-semibold'
      : 'hover:bg-brass-400/15')

  return (
    <div className="flex-1 overflow-y-auto px-6 py-10">
      <div className="mx-auto max-w-xl space-y-10">
        <header className="text-center">
          <h1 className="font-display text-4xl tracking-wider text-brass-700 uppercase dark:text-brass-300">
            Settings
          </h1>
          <div className="deco-divider mt-3" aria-hidden="true" />
        </header>

        <section className="space-y-4">
          <SectionTitle className="text-brass-700 dark:text-brass-300">
            Theme
          </SectionTitle>
          <div
            role="radiogroup"
            aria-label="Theme"
            className="flex border border-brass-500"
          >
            <button
              type="button"
              role="radio"
              aria-checked={theme === 'light'}
              onClick={() => setTheme('light')}
              className={optionClass('light')}
            >
              Parchment (light)
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={theme === 'dark'}
              onClick={() => setTheme('dark')}
              className={optionClass('dark') + ' border-l border-brass-500'}
            >
              Midnight (dark)
            </button>
          </div>
        </section>

        <section className="space-y-4 border border-blood-400/60 bg-blood-400/5 p-5">
          <SectionTitle className="text-blood-600 dark:text-blood-300">
            Burn the archive
          </SectionTitle>
          <p className="font-serif text-lg text-ink-600 italic dark:text-parchment-300/80">
            You have {notes.length} {notes.length === 1 ? 'note' : 'notes'}.
            Once they're gone, they can't be recovered.
          </p>

          {!confirming ? (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              disabled={notes.length === 0}
              className="border border-blood-600 bg-blood-600 px-5 py-2 text-sm font-semibold tracking-[0.2em] text-parchment-50 uppercase hover:bg-blood-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Delete all notes
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-serif text-lg font-semibold">
                Delete all {notes.length} notes?
              </span>
              <button
                type="button"
                onClick={handleDeleteAll}
                className="border border-blood-600 bg-blood-600 px-5 py-2 text-sm font-semibold tracking-[0.2em] text-parchment-50 uppercase hover:bg-blood-400"
              >
                Yes, burn them
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="border border-brass-500 px-5 py-2 text-sm tracking-[0.2em] uppercase hover:bg-brass-400/15"
              >
                Cancel
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
