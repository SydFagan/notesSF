import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'

// QuoteButton: grabs a random quote and turns it into a note.
// loading=true disables the button -> fetch -> check res.ok -> create the note -> go to it.
// Any failure goes to catch and shows an error; no note is created.
// finally turns loading off either way.

export default function QuoteButton() {
  const { createNote } = useNotes()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleClick() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('https://dummyjson.com/quotes/random')
      if (!res.ok) throw new Error(`status ${res.status}`)
      const data = await res.json()
      const note = createNote(data.author, data.quote)
      navigate(`/notes/${note.id}`)
    } catch (err) {
      setError(`Couldn't get a quote (${err.message})`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button type="button" onClick={handleClick} disabled={loading} className="btn-outline w-full">
        {loading ? 'Summoning…' : '❝ New note from quote'}
      </button>
      {error && (
        <p role="alert" className="mt-2 border-l-4 border-blood-400 px-3 py-1 font-serif text-sm text-blood-600 italic dark:text-blood-300">
          {error}
        </p>
      )}
    </div>
  )
}