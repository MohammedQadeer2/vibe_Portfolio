import { Routes, Route } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from '../pages/Home'
import Admin from '../pages/Admin'

// Handles page routes and adds a soft page transition
function AppRouter() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route
          path="/"
          element={
            <motion.main
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="bg-brand-pale text-black min-h-screen"
            >
              <Home /> {/* Main public landing page with all portfolio sections */}
            </motion.main>
          }
        />
        <Route
          path="/admin"
          element={
            <motion.main
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="bg-brand-pale text-black min-h-screen"
            >
              <Admin />
            </motion.main>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default AppRouter // Used by App.jsx as the central router for the app

