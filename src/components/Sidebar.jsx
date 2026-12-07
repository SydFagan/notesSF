import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'
import NoteList from './NoteList.jsx'
import QuoteButton from './QuoteButton.jsx'

// Sidebar: title, New Note button, quote button and the search box.
// search is a controlled input: its value is stored in state and each keystroke
// calls setSearch. NoteList gets the text and does the filtering. 
// createNote() returns the new note, so that wecan navigate straight to its URL.

export default function Sidebar() {
  const { createNote } = useNotes()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  function handleNewNote() {
    const note = createNote()
    navigate(`/notes/${note.id}`)
  }

  return (
    <aside className="flex max-h-[45vh] shrink-0 flex-col gap-3 border-b-2 border-brass-500 bg-parchment-100 p-5 md:h-full md:max-h-none md:w-80 md:border-r-2 md:border-b-0 dark:bg-ink-950">
      <header className="flex items-center justify-between">
        <Link to="/" className="font-display text-2xl tracking-wider whitespace-nowrap text-brass-700 uppercase dark:text-brass-300">
          Case Files
        </Link>
        <Link to="/settings" className="text-xs tracking-widest uppercase hover:text-brass-500">
          Settings
        </Link>
      </header>

      <button type="button" onClick={handleNewNote} className="btn-brass">
        + New Note
      </button>
      <QuoteButton />

      <input
        type="search"
        aria-label="Search notes"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search the files…"
        className="border-b border-brass-500 bg-transparent px-1 py-1.5 font-serif italic outline-none focus:border-verdigris-400"
      />
      <div className="deco-divider" />

      <NoteList search={search} />
    </aside>
  )
}
