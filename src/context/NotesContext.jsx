import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'notes-app-notes'

const NotesContext = createContext(null)

function loadNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    const parsed = saved ? JSON.parse(saved) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(loadNotes)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {
    }
  }, [notes])

  function createNote({ title = '', content = '' } = {}) {
    const note = { id: makeId(), title, content, updatedAt: Date.now() }
    setNotes((prev) => [note, ...prev])
    return note
  }

  function updateNote(id, changes) {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, ...changes, updatedAt: Date.now() } : note,
      ),
    )
  }
  function deleteNote(id) {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  function deleteAllNotes() {
    setNotes([])
  }
  const value = { notes, createNote, updateNote, deleteNote, deleteAllNotes }

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}
export function useNotes() {
  const context = useContext(NotesContext)
  if (!context) {
    throw new Error('useNotes must be used inside a NotesProvider')
  }
  return context
}
