import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useNotes } from '../context/NotesContext.jsx'

const QUOTE_URL = 'https://dummyjson.com/quotes/random'

export default function QuoteButton() {
  const { createNote } = useNotes()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleClick() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(QUOTE_URL)
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      const data = await res.json()
      if (!data.quote) throw new Error('No quote in response')

      const note = createNote({
        title: data.author || 'Unknown',
        content: data.quote,
      })
      navigate(`/notes/${note.id}`)
    } catch (err) {
      setError(`The spirits are silent: ${err.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 border border-verdigris-600 px-3 py-2 text-sm tracking-[0.15em] text-verdigris-600 uppercase transition hover:bg-verdigris-600 hover:text-parchment-50 disabled:cursor-wait disabled:opacity-60 disabled:hover:bg-transparent disabled:hover:text-verdigris-600 dark:border-verdigris-400 dark:text-verdigris-300 dark:hover:bg-verdigris-800 dark:hover:text-verdigris-300"
      >
        {loading ? (
          <span
            className="h-3 w-3 animate-spin border border-current border-t-transparent"
            aria-hidden="true"
          />
        ) : (
          <span aria-hidden="true">❝</span>
        )}
        {loading ? 'Summoning…' : 'New note from quote'}
      </button>
      {error && (
        <p
          role="alert"
          className="mt-2 border-l-4 border-blood-400 bg-blood-400/10 px-3 py-1.5 font-serif text-sm text-blood-600 italic dark:text-blood-300"
        >
          {error}
        </p>
      )}
    </div>
  )
}
