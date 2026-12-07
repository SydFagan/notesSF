import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { NotesProvider } from './context/NotesContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './index.css'

// Entry point. Wraps the app in three providers, outermost first:
// BrowserRouter (gives every component access to the URL), ThemeProvider
// (light/dark setting), and NotesProvider (the notes array + functions).
// Anything inside a provider can read it with useContext.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <NotesProvider>
          <App />
        </NotesProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
