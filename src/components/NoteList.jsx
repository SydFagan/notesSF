import { NavLink } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'
import { formatDate } from '../utils.js'

function preview(content) {
  const text = content.trim().replace(/\s+/g, ' ')
  if (!text) return 'No additional text'
  return text.length > 60 ? text.slice(0, 60) + '…' : text
}
function Message({ children }) {
  return (
    <p className="px-6 py-8 text-center font-serif text-base text-ink-600 italic dark:text-parchment-300/70">
      {children}
    </p>
  )
}
export default function NoteList({ search }) {
  const { notes } = useNotes()

  const query = search.trim().toLowerCase()
  const visibleNotes = [...notes]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter(
      (note) =>
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query),
    )

  if (notes.length === 0) {
    return (
      <Message>
        No notes yet. The ledger is empty - press{' '}
        <span className="font-semibold not-italic">New Note</span> to begin.
      </Message>
    )
  }

  if (visibleNotes.length === 0) {
    return <Message>No notes match “{search.trim()}”.</Message>
  }
  return (
    <nav className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
      <ul className="space-y-1">
        {visibleNotes.map((note) => (
          <li key={note.id}>
            <NavLink
              to={`/notes/${note.id}`}
              className={({ isActive }) =>
                'block border-l-4 px-3 py-2 transition ' +
                (isActive
                  ? 'border-brass-400 bg-brass-400/25 dark:bg-brass-400/15'
                  : 'border-transparent hover:border-verdigris-400 hover:bg-ink-900/5 dark:hover:bg-parchment-100/5')
              }
            >
              {({ isActive }) => (
                <>
                  <p
                    className={
                      'truncate font-display text-lg tracking-wide ' +
                      (isActive ? 'text-brass-700 dark:text-brass-300' : '')
                    }
                  >
                    {note.title.trim() || 'Untitled'}
                  </p>
                  <p className="truncate text-sm text-ink-600 dark:text-parchment-300/70">
                    <span className="mr-2 text-xs tracking-wider text-verdigris-600 uppercase dark:text-verdigris-400">
                      {formatDate(note.updatedAt)}
                    </span>
                    {preview(note.content)}
                  </p>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
