import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

// Two-pane shell: flex-col stacks the sidebar on top on small screens,
// md:flex-row puts it beside the main panel on  the wider screens.
// <Outlet /> is where the matched child route (editor, settings, etc.) appears.

export default function Layout() {
  return (
    <div className="flex h-full flex-col bg-parchment-50 text-ink-900 md:flex-row dark:bg-ink-900 dark:text-parchment-100">
      <Sidebar />
      <main className="sunburst flex min-h-0 flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  )
}
