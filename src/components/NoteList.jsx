import { NavLink } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'

// NoteList: sorts notes newest first, then keeps only the ones whose title or
// content contains the search text. Two empty messages: no notes at all, or
// none matching. Each note is a <NavLink>; NavLink passes `isActive` so we can highlight the open note.
// The editor reads the URL, so the open note stays open even if it's filtered
// out of this list.

export default function NoteList({ search }) {
  const { notes } = useNotes()
  const query = search.toLowerCase()

  const visible = [...notes]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter((n) => n.title.toLowerCase().includes(query) || n.content.toLowerCase().includes(query))

  if (notes.length === 0) return <p className="empty-text">No notes yet. Click New Note to begin.</p>
  if (visible.length === 0) return <p className="empty-text">No notes match “{search}”.</p>

  return (
    <nav className="-mx-2 min-h-0 flex-1 overflow-y-auto">
      {visible.map((note) => (
        <NavLink
          key={note.id}
          to={`/notes/${note.id}`}
          className={({ isActive }) =>
            'block border-l-4 px-3 py-2 ' +
            (isActive ? 'border-brass-400 bg-brass-400/20' : 'border-transparent hover:border-verdigris-400')
          }
        >
          <p className="truncate font-display text-lg">{note.title || 'Untitled'}</p>
          <p className="truncate text-sm opacity-70">
            {new Date(note.updatedAt).toLocaleDateString()} · {note.content || 'No additional text'}
          </p>
        </NavLink>
      ))}
    </nav>
  )
}
