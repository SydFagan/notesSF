import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'notes-app-notes'
const NotesContext = createContext()

export function NotesProvider({ children }) {
  const [notes, setNotes] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  function createNote(title = '', content = '') {
    const note = { id: crypto.randomUUID(), title, content, updatedAt: Date.now() }
    setNotes((prev) => [note, ...prev])
    return note
  }

  function updateNote(id, changes) {
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...changes, updatedAt: Date.now() } : n)))
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id))
  }

  function deleteAllNotes() {
    setNotes([])
  }

  return (
    <NotesContext.Provider value={{ notes, createNote, updateNote, deleteNote, deleteAllNotes }}>
      {children}
    </NotesContext.Provider>
  )
}
export const useNotes = () => useContext(NotesContext)
