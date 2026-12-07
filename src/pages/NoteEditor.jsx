import { Link, useNavigate, useParams } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'
import { formatFullDate } from '../utils.js'


// NoteEditor: the open note comes from the URL, not from state.
// useParams() gives noteId, and we look that note up in context, so
// refreshing or bookmarking /notes/<id> reopens the same note.
// If there's no note with that id we return "Note not found" early.
// The inputs are controlled: value comes from the note, and onChange calls
// updateNote.


export default function NoteEditor() {
  const { noteId } = useParams()
  const { notes, updateNote, deleteNote } = useNotes()
  const navigate = useNavigate()

  const note = notes.find((n) => n.id === noteId)

  if (!note) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="deco-frame max-w-sm bg-parchment-50 px-10 py-10 text-center dark:bg-ink-900">
          <h2 className="font-display text-3xl tracking-wider text-blood-600 uppercase dark:text-blood-300">
            Note not found
          </h2>
          <p className="mt-3 font-serif text-lg text-ink-600 italic dark:text-parchment-300/70">
            This file has gone missing/burned perhaps, or never written.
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

  function handleDelete() {
    navigate('/', { replace: true })
    deleteNote(note.id)
  }

  return (
    <article className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between gap-4 border-b border-brass-500/50 px-6 py-3 md:px-10">
        <p className="text-xs tracking-[0.2em] text-verdigris-600 uppercase dark:text-verdigris-400">
          Last entry · {formatFullDate(note.updatedAt)}
        </p>
        <button
          type="button"
          onClick={handleDelete}
          className="border border-blood-400 px-3 py-1 text-xs tracking-[0.2em] text-blood-600 uppercase transition hover:bg-blood-600 hover:text-parchment-50 dark:text-blood-300 dark:hover:bg-blood-600 dark:hover:text-parchment-50"
        >
          Delete
        </button>
      </div>

      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col px-6 py-6 md:px-10">
        <label htmlFor="note-title" className="sr-only">
          Title
        </label>
        <input
          id="note-title"
          value={note.title}
          onChange={(e) => updateNote(note.id, { title: e.target.value })}
          placeholder="Untitled"
          autoFocus={note.title === ''}
          className="w-full bg-transparent font-display text-4xl tracking-wide text-brass-700 outline-none placeholder:text-brass-500/40 dark:text-brass-300"
        />
        <div className="deco-divider my-4" aria-hidden="true" />
        <label htmlFor="note-content" className="sr-only">
          Content
        </label>
        <textarea
          id="note-content"
          value={note.content}
          onChange={(e) => updateNote(note.id, { content: e.target.value })}
          placeholder="Begin your account…"
          className="w-full flex-1 resize-none bg-transparent font-serif text-xl leading-relaxed outline-none placeholder:text-ink-600/40 placeholder:italic dark:placeholder:text-parchment-300/30"
        />
      </div>
    </article>
  )
}
