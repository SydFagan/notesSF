import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import EmptyState from './pages/EmptyState.jsx'
import NoteEditor from './pages/NoteEditor.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'

// Route table. "/" renders <Layout> (sidebar + <Outlet />). Whichever child
// route matches the rest of the URL is drawn where <Outlet /> sits:
//   /               -> EmptyState (index route)
//   /notes/:noteId  -> NoteEditor (:noteId becomes a URL parameter)
//   /settings       -> Settings
//   anything else   -> NotFound (the "*" catch-all)43eqA <- My cat Moose apparently had something to say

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
