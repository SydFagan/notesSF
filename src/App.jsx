import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import EmptyState from './pages/EmptyState.jsx'
import NoteEditor from './pages/NoteEditor.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<EmptyState />} />
        <Route path="notes/:noteId" element={<NoteEditor />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
