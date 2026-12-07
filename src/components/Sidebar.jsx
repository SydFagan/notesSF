import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'
import NoteList from './NoteList.jsx'
import QuoteButton from './QuoteButton.jsx'

export default function Sidebar() {
  const { createNote } = useNotes()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  function handleNewNote() {
    const note = createNote()
    navigate(`/notes/${note.id}`)
  }

  return (
    <aside className="flex max-h-[45vh] shrink-0 flex-col border-b-2 border-brass-500 bg-parchment-100 md:h-full md:max-h-none md:w-80 md:border-r-2 md:border-b-0 dark:bg-ink-950">
      <header className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between gap-2">
          <Link to="/">
            <span className="font-display text-2xl tracking-wider whitespace-nowrap text-brass-700 uppercase dark:text-brass-300">
              Case Files
            </span>
          </Link>
          <Link
            to="/settings"
            title="Settings"
            className="px-2 py-1 text-xs tracking-[0.2em] text-ink-600 uppercase hover:text-brass-600 dark:text-parchment-300 dark:hover:text-brass-300"
          >
            Settings
          </Link>
        </div>
        <p className="mt-1 font-serif text-sm text-ink-600 italic dark:text-parchment-300/70">
          Records kept after dark
        </p>
      </header>

      <div className="space-y-2 px-5 pb-3">
        <button
          type="button"
          onClick={handleNewNote}
          className="w-full border border-brass-600 bg-brass-400 px-3 py-2 text-sm font-semibold tracking-[0.2em] text-ink-950 uppercase shadow-[inset_0_0_0_2px_var(--color-brass-200)] transition hover:bg-brass-300"
        >
          + New Note
        </button>
        <QuoteButton />
      </div>

      <div className="px-5 pb-3">
        <label htmlFor="search" className="sr-only">
          Search notes
        </label>
        <input
          id="search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search the files…"
          className="w-full border-b border-brass-500 bg-transparent px-1 py-1.5 font-serif text-base italic outline-none placeholder:text-ink-600/60 focus:border-verdigris-400 dark:placeholder:text-parchment-300/40"
        />
      </div>

      <div className="mx-5 mb-2">
        <div className="deco-divider" aria-hidden="true" />
      </div>

      <NoteList search={search} />
    </aside>
  )
}
